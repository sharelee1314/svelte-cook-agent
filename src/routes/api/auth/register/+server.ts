import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { prisma } from '$lib/server/db';
import { hashPassword, createToken } from '$lib/server/auth';
import { registerSchema, type ApiResponse } from '$lib/schemas';

export const POST: RequestHandler = async ({ request }) => {
	try {
		const body = await request.json();
		const validatedData = registerSchema.parse(body);

		// 检查邮箱是否已存在
		const existingUser = await prisma.user.findUnique({
			where: { email: validatedData.email }
		});

		if (existingUser) {
			return json<ApiResponse>({
				success: false,
				error: '该邮箱已被注册'
			}, { status: 400 });
		}

		// 创建新用户
		const passwordHash = await hashPassword(validatedData.password);
		const user = await prisma.user.create({
			data: {
				email: validatedData.email,
				name: validatedData.name,
				passwordHash
			},
			select: {
				id: true,
				email: true,
				name: true,
				avatarUrl: true,
				bio: true,
				level: true,
				points: true,
				createdAt: true
			}
		});

		// 生成 JWT token
		const token = await createToken({
			userId: user.id,
			email: user.email
		});

		return json<ApiResponse>({
			success: true,
			data: {
				user,
				token
			},
			message: '注册成功'
		});

	} catch (error) {
		console.error('Registration error:', error);
		
		if (error instanceof Error && error.name === 'ZodError') {
			return json<ApiResponse>({
				success: false,
				error: '输入数据格式错误'
			}, { status: 400 });
		}

		return json<ApiResponse>({
			success: false,
			error: '注册失败，请稍后重试'
		}, { status: 500 });
	}
}; 