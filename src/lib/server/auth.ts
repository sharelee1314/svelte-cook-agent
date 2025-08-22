import bcrypt from 'bcryptjs';
import { SignJWT, jwtVerify } from 'jose';
import { JWT_SECRET } from '$env/static/private';

const secret = new TextEncoder().encode(JWT_SECRET);

export interface JWTPayload {
	userId: string;
	email: string;
	[key: string]: any; // 添加索引签名以兼容jose的JWTPayload类型
}

// 密码加密
export async function hashPassword(password: string): Promise<string> {
	return bcrypt.hash(password, 12);
}

// 密码验证
export async function verifyPassword(password: string, hash: string): Promise<boolean> {
	return bcrypt.compare(password, hash);
}

// 生成 JWT Token
export async function createToken(payload: JWTPayload): Promise<string> {
	return new SignJWT(payload)
		.setProtectedHeader({ alg: 'HS256' })
		.setIssuedAt()
		.setExpirationTime('7d')
		.sign(secret);
}

// 验证 JWT Token
export async function verifyToken(token: string): Promise<JWTPayload | null> {
	try {
		const { payload } = await jwtVerify(token, secret);
		return payload as JWTPayload;
	} catch (error) {
		return null;
	}
}

// 从请求中获取用户信息
export async function getUserFromRequest(request: Request): Promise<JWTPayload | null> {
	const authHeader = request.headers.get('authorization');
	if (!authHeader?.startsWith('Bearer ')) {
		return null;
	}

	const token = authHeader.slice(7);
	return verifyToken(token);
} 