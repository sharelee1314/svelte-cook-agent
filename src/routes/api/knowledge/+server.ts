import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { prisma } from '$lib/server/db';
import { getUserFromRequest } from '$lib/server/auth';
import { createKnowledgeSchema, paginationSchema, type ApiResponse } from '$lib/schemas';

// 获取知识库列表
export const GET: RequestHandler = async ({ request, url }) => {
	try {
		const userPayload = await getUserFromRequest(request);
		if (!userPayload) {
			return json<ApiResponse>({
				success: false,
				error: '未授权访问'
			}, { status: 401 });
		}

		// 解析查询参数
		const page = parseInt(url.searchParams.get('page') || '1');
		const limit = parseInt(url.searchParams.get('limit') || '20');
		const search = url.searchParams.get('search') || undefined;
		const category = url.searchParams.get('category') || undefined;

		const skip = (page - 1) * limit;

		// 构建查询条件
		const where: any = {
			userId: userPayload.userId
		};

		if (search) {
			where.OR = [
				{ title: { contains: search } },
				{ content: { contains: search } },
				{ tags: { contains: search } }
			];
		}

		if (category && category !== 'all') {
			where.category = category;
		}

		// 获取数据
		const [items, total] = await Promise.all([
			prisma.knowledgeBase.findMany({
				where,
				orderBy: { createdAt: 'desc' },
				skip,
				take: limit,
				select: {
					id: true,
					title: true,
					content: true,
					category: true,
					tags: true,
					type: true,
					fileUrl: true,
					createdAt: true,
					updatedAt: true
				}
			}),
			prisma.knowledgeBase.count({ where })
		]);

		// 解析 tags JSON 字符串
		const processedItems = items.map(item => ({
			...item,
			tags: JSON.parse(item.tags || '[]')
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
		console.error('Get knowledge error:', error);
		return json<ApiResponse>({
			success: false,
			error: '获取知识库失败'
		}, { status: 500 });
	}
};

// 创建知识条目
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
		const validatedData = createKnowledgeSchema.parse(body);

		// 创建知识条目
		const knowledge = await prisma.knowledgeBase.create({
			data: {
				userId: userPayload.userId,
				title: validatedData.title,
				content: validatedData.content,
				category: validatedData.category,
				tags: JSON.stringify(validatedData.tags),
				type: validatedData.type
			}
		});

		// 返回处理后的数据
		const processedKnowledge = {
			...knowledge,
			tags: JSON.parse(knowledge.tags || '[]')
		};

		return json<ApiResponse>({
			success: true,
			data: processedKnowledge,
			message: '知识条目创建成功'
		});

	} catch (error) {
		console.error('Create knowledge error:', error);
		
		if (error instanceof Error && error.name === 'ZodError') {
			return json<ApiResponse>({
				success: false,
				error: '输入数据格式错误'
			}, { status: 400 });
		}

		return json<ApiResponse>({
			success: false,
			error: '创建知识条目失败'
		}, { status: 500 });
	}
}; 