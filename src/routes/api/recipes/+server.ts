import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { prisma } from '$lib/server/db';
import { getUserFromRequest } from '$lib/server/auth';
import { createRecipeSchema, type ApiResponse } from '$lib/schemas';

// 获取菜谱列表
export const GET: RequestHandler = async ({ request, url }) => {
	try {
		const userPayload = await getUserFromRequest(request);
		
		// 解析查询参数
		const page = parseInt(url.searchParams.get('page') || '1');
		const limit = parseInt(url.searchParams.get('limit') || '20');
		const search = url.searchParams.get('search') || undefined;
		const difficulty = url.searchParams.get('difficulty') || undefined;
		const cuisine = url.searchParams.get('cuisine') || undefined;

		const skip = (page - 1) * limit;

		// 构建查询条件
		const where: any = {};

		if (search) {
			where.OR = [
				{ name: { contains: search } },
				{ description: { contains: search } },
				{ tags: { contains: search } },
				{ ingredients: { contains: search } }
			];
		}

		if (difficulty && difficulty !== 'all') {
			where.difficulty = difficulty;
		}

		if (cuisine && cuisine !== 'all') {
			where.cuisine = cuisine;
		}

		// 获取数据
		const [items, total] = await Promise.all([
			prisma.recipe.findMany({
				where,
				orderBy: { createdAt: 'desc' },
				skip,
				take: limit,
				select: {
					id: true,
					name: true,
					description: true,
					ingredients: true,
					instructions: true,
					difficulty: true,
					cookTime: true,
					servings: true,
					rating: true,
					cuisine: true,
					tags: true,
					imageUrl: true,
					createdAt: true,
					updatedAt: true,
					user: {
						select: {
							id: true,
							name: true,
							avatarUrl: true
						}
					},
					userRecipes: userPayload ? {
						where: { userId: userPayload.userId },
						select: {
							liked: true,
							rating: true
						}
					} : false,
					_count: {
						select: {
							userRecipes: true
						}
					}
				}
			}),
			prisma.recipe.count({ where })
		]);

		// 处理数据
		const processedItems = items.map(item => ({
			...item,
			ingredients: JSON.parse(item.ingredients || '[]'),
			instructions: JSON.parse(item.instructions || '[]'),
			tags: JSON.parse(item.tags || '[]'),
			liked: userPayload ? (item.userRecipes?.[0]?.liked || false) : false,
			userRating: userPayload ? (item.userRecipes?.[0]?.rating || null) : null,
			likesCount: item._count.userRecipes
		}));

		return json<ApiResponse>({
			success: true,
			data: {
				items: processedItems,
				pagination: {
					page,
					limit,
					total,
					pages: Math.ceil(total / limit)
				}
			}
		});

	} catch (error) {
		console.error('Get recipes error:', error);
		return json<ApiResponse>({
			success: false,
			error: '获取菜谱失败'
		}, { status: 500 });
	}
};

// 创建菜谱
export const POST: RequestHandler = async ({ request }) => {
	try {
		const userPayload = await getUserFromRequest(request);
		if (!userPayload) {
			return json<ApiResponse>({
				success: false,
				error: '未授权访问'
			}, { status: 401 });
		}

		const body = await request.json();
		const validatedData = createRecipeSchema.parse(body);

		// 创建菜谱
		const recipe = await prisma.recipe.create({
			data: {
				userId: userPayload.userId,
				name: validatedData.name,
				description: validatedData.description,
				ingredients: JSON.stringify(validatedData.ingredients),
				instructions: JSON.stringify(validatedData.instructions),
				difficulty: validatedData.difficulty,
				cookTime: validatedData.cookTime,
				servings: validatedData.servings,
				cuisine: validatedData.cuisine,
				tags: JSON.stringify(validatedData.tags),
				imageUrl: validatedData.imageUrl
			},
			include: {
				user: {
					select: {
						id: true,
						name: true,
						avatarUrl: true
					}
				}
			}
		});

		// 处理返回数据
		const processedRecipe = {
			...recipe,
			ingredients: JSON.parse(recipe.ingredients || '[]'),
			instructions: JSON.parse(recipe.instructions || '[]'),
			tags: JSON.parse(recipe.tags || '[]')
		};

		return json<ApiResponse>({
			success: true,
			data: processedRecipe,
			message: '菜谱创建成功'
		});

	} catch (error) {
		console.error('Create recipe error:', error);
		
		if (error instanceof Error && error.name === 'ZodError') {
			return json<ApiResponse>({
				success: false,
				error: '输入数据格式错误'
			}, { status: 400 });
		}

		return json<ApiResponse>({
			success: false,
			error: '创建菜谱失败'
		}, { status: 500 });
	}
}; 