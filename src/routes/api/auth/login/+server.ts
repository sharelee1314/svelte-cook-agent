import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { prisma } from '$lib/server/db';
import { verifyPassword, createToken } from '$lib/server/auth';
import { loginSchema, type ApiResponse } from '$lib/schemas';

export const POST: RequestHandler = async ({ request }) => {
	try {
		const body = await request.json();
		const validatedData = loginSchema.parse(body);

		// 查找用户
		const user = await prisma.user.findUnique({
			where: { email: validatedData.email }
		});

		if (!user) {
			return json<ApiResponse>({
				success: false,
				error: '邮箱或密码错误'
			}, { status: 401 });
		}

		// 验证密码
		const isPasswordValid = await verifyPassword(validatedData.password, user.passwordHash);
		if (!isPasswordValid) {
			return json<ApiResponse>({
				success: false,
				error: '邮箱或密码错误'
			}, { status: 401 });
		}

		// 生成 JWT token
		const token = await createToken({
			userId: user.id,
			email: user.email
		});

		// 返回用户信息（不包含密码）
		const { passwordHash, ...userWithoutPassword } = user;

		return json<ApiResponse>({
			success: true,
			data: {
				user: userWithoutPassword,
				token
			},
			message: '登录成功'
		});

	} catch (error) {
		console.error('Login error:', error);
		
		if (error instanceof Error && error.name === 'ZodError') {
			return json<ApiResponse>({
				success: false,
				error: '输入数据格式错误'
			}, { status: 400 });
		}

		return json<ApiResponse>({
			success: false,
			error: '登录失败，请稍后重试'
		}, { status: 500 });
	}
}; 