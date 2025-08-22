import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { prisma } from '$lib/server/db';
import { getUserFromRequest } from '$lib/server/auth';
import type { ApiResponse } from '$lib/schemas';

export const GET: RequestHandler = async ({ request }) => {
	try {
		// 验证用户身份
		const userPayload = await getUserFromRequest(request);
		if (!userPayload) {
			return json<ApiResponse>({
				success: false,
				error: '未授权访问'
			}, { status: 401 });
		}

		// 获取用户详细信息
		const user = await prisma.user.findUnique({
			where: { id: userPayload.userId },
			select: {
				id: true,
				email: true,
				name: true,
				avatarUrl: true,
				bio: true,
				level: true,
				points: true,
				createdAt: true,
				updatedAt: true,
				_count: {
					select: {
						knowledgeBase: true,
						recipes: true,
						conversations: true,
						achievements: true
					}
				}
			}
		});

		if (!user) {
			return json<ApiResponse>({
				success: false,
				error: '用户不存在'
			}, { status: 404 });
		}

		return json<ApiResponse>({
			success: true,
			data: user
		});

	} catch (error) {
		console.error('Get user error:', error);
		return json<ApiResponse>({
			success: false,
			error: '获取用户信息失败'
		}, { status: 500 });
	}
}; 