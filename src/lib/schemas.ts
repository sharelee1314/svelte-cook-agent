import { z } from 'zod';

// 用户相关模式
export const registerSchema = z.object({
	email: z.string().email('请输入有效的邮箱地址'),
	name: z.string().min(2, '姓名至少需要2个字符').max(50, '姓名不能超过50个字符'),
	password: z.string().min(6, '密码至少需要6个字符').max(100, '密码不能超过100个字符')
});

export const loginSchema = z.object({
	email: z.string().email('请输入有效的邮箱地址'),
	password: z.string().min(1, '请输入密码')
});

export const updateProfileSchema = z.object({
	name: z.string().min(2, '姓名至少需要2个字符').max(50, '姓名不能超过50个字符').optional(),
	bio: z.string().max(500, '个人简介不能超过500个字符').optional(),
	avatarUrl: z.string().url('请输入有效的头像URL').optional()
});

// 知识库相关模式
export const createKnowledgeSchema = z.object({
	title: z.string().min(1, '标题不能为空').max(200, '标题不能超过200个字符'),
	content: z.string().min(1, '内容不能为空'),
	category: z.string().min(1, '请选择分类'),
	tags: z.array(z.string()).default([]),
	type: z.enum(['document', 'recipe', 'tips']).default('document')
});

export const updateKnowledgeSchema = createKnowledgeSchema.partial();

// 菜谱相关模式
export const createRecipeSchema = z.object({
	name: z.string().min(1, '菜谱名称不能为空').max(100, '菜谱名称不能超过100个字符'),
	description: z.string().min(1, '描述不能为空').max(500, '描述不能超过500个字符'),
	ingredients: z.array(z.string()).min(1, '至少需要一个食材'),
	instructions: z.array(z.string()).min(1, '至少需要一个制作步骤'),
	difficulty: z.enum(['简单', '中等', '困难']),
	cookTime: z.number().min(1, '烹饪时间至少1分钟').max(1440, '烹饪时间不能超过24小时'),
	servings: z.number().min(1, '至少1人份').max(50, '不能超过50人份'),
	cuisine: z.string().min(1, '请选择菜系'),
	tags: z.array(z.string()).default([]),
	imageUrl: z.string().url('请输入有效的图片URL').optional()
});

export const updateRecipeSchema = createRecipeSchema.partial();

// 对话相关模式
export const createConversationSchema = z.object({
	title: z.string().min(1, '对话标题不能为空').max(100, '对话标题不能超过100个字符')
});

export const createMessageSchema = z.object({
	content: z.string().min(1, '消息内容不能为空').max(5000, '消息内容不能超过5000个字符'),
	role: z.enum(['user', 'assistant']).default('user')
});

// 分页参数模式
export const paginationSchema = z.object({
	page: z.number().min(1).default(1),
	limit: z.number().min(1).max(100).default(20),
	search: z.string().optional(),
	category: z.string().optional(),
	tags: z.array(z.string()).optional()
});

// 响应类型
export type ApiResponse<T = any> = {
	success: boolean;
	data?: T;
	error?: string;
	message?: string;
};

// 导出类型
export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
export type CreateKnowledgeInput = z.infer<typeof createKnowledgeSchema>;
export type UpdateKnowledgeInput = z.infer<typeof updateKnowledgeSchema>;
export type CreateRecipeInput = z.infer<typeof createRecipeSchema>;
export type UpdateRecipeInput = z.infer<typeof updateRecipeSchema>;
export type CreateConversationInput = z.infer<typeof createConversationSchema>;
export type CreateMessageInput = z.infer<typeof createMessageSchema>;
export type PaginationInput = z.infer<typeof paginationSchema>; 