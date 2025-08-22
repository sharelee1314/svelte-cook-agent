import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
	// 清理现有数据
	await prisma.message.deleteMany();
	await prisma.conversation.deleteMany();
	await prisma.userRecipe.deleteMany();
	await prisma.userAchievement.deleteMany();
	await prisma.userSkill.deleteMany();
	await prisma.learningProgress.deleteMany();
	await prisma.knowledgeBase.deleteMany();
	await prisma.recipe.deleteMany();
	await prisma.user.deleteMany();

	// 创建测试用户
	const passwordHash = await bcrypt.hash('123456', 12);
	
	const user1 = await prisma.user.create({
		data: {
			email: 'chef@example.com',
			name: '厨艺爱好者',
			passwordHash,
			bio: '热爱烹饪，喜欢尝试各种菜系，追求美食与健康的平衡。',
			level: 'intermediate',
			points: 2850
		}
	});

	const user2 = await prisma.user.create({
		data: {
			email: 'admin@example.com',
			name: '系统管理员',
			passwordHash,
			bio: '系统管理员账户',
			level: 'advanced',
			points: 5000
		}
	});

	// 创建系统预设菜谱
	const recipes = [
		{
			name: '宫保鸡丁',
			description: '经典川菜，鸡肉嫩滑，花生酥脆，口感丰富。',
			ingredients: JSON.stringify(['鸡胸肉 300g', '花生米 100g', '干辣椒 10个', '花椒 1茶匙', '蒜 3瓣', '姜 1块', '葱 2根']),
			instructions: JSON.stringify([
				'鸡胸肉切丁，用料酒、生抽、淀粉腌制15分钟',
				'热锅下油，炸花生米至酥脆，盛起备用',
				'爆炒干辣椒和花椒至香味四溢',
				'下鸡丁大火炒至变色',
				'加入蒜姜爆香，调味炒匀',
				'最后加入花生米翻炒几下即可'
			]),
			difficulty: '中等',
			cookTime: 25,
			servings: 4,
			rating: 4.8,
			cuisine: '川菜',
			tags: JSON.stringify(['下饭菜', '经典', '家常']),
			imageUrl: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop'
		},
		{
			name: '意式千层面',
			description: '层次丰富的意式经典，芝士香浓，肉酱浓郁。',
			ingredients: JSON.stringify(['千层面片 12片', '牛肉末 500g', '马苏里拉芝士 200g', '番茄酱 300ml', '洋葱 1个', '大蒜 3瓣']),
			instructions: JSON.stringify([
				'制作肉酱：洋葱蒜爆香，下牛肉末炒散',
				'加入番茄酱煮20分钟至浓稠',
				'千层面片煮至半熟',
				'烤盘刷油，铺一层面片',
				'依次铺肉酱、芝士，重复3-4层',
				'烤箱180度烤30分钟至表面金黄'
			]),
			difficulty: '困难',
			cookTime: 90,
			servings: 6,
			rating: 4.6,
			cuisine: '意式',
			tags: JSON.stringify(['烘焙', '芝士', '西餐'])
		},
		{
			name: '日式照烧鸡腿',
			description: '简单易做的日式料理，甜咸适中，色泽诱人。',
			ingredients: JSON.stringify(['鸡腿 2只', '生抽 3勺', '老抽 1勺', '蜂蜜 2勺', '料酒 1勺', '姜片 3片']),
			instructions: JSON.stringify([
				'鸡腿去骨，皮朝下煎至金黄',
				'翻面继续煎2分钟',
				'调制照烧汁：生抽、老抽、蜂蜜、料酒混合',
				'倒入照烧汁，加姜片',
				'小火焖煮8分钟至汁水浓稠',
				'切片装盘，淋上汤汁即可'
			]),
			difficulty: '简单',
			cookTime: 20,
			servings: 2,
			rating: 4.9,
			cuisine: '日式',
			tags: JSON.stringify(['快手菜', '照烧', '鸡肉'])
		}
	];

	for (const recipeData of recipes) {
		await prisma.recipe.create({
			data: {
				...recipeData,
				userId: null // 系统预设菜谱
			}
		});
	}

	// 为用户创建知识库条目
	await prisma.knowledgeBase.createMany({
		data: [
			{
				userId: user1.id,
				title: '川菜烹饪技巧大全',
				content: '川菜以麻辣鲜香著称，主要调料包括豆瓣酱、花椒、干辣椒等。掌握火候是关键，要做到急火快炒...',
				category: '技法',
				tags: JSON.stringify(['川菜', '辣椒', '调料']),
				type: 'document'
			},
			{
				userId: user1.id,
				title: '食材保存方法',
				content: '不同食材的保存方法各不相同，蔬菜类应该放在冰箱冷藏室，肉类要密封冷冻...',
				category: '知识',
				tags: JSON.stringify(['保存', '新鲜', '冷藏']),
				type: 'tips'
			}
		]
	});

	// 创建用户技能
	await prisma.userSkill.createMany({
		data: [
			{ userId: user1.id, skillName: '刀工技法', level: 85 },
			{ userId: user1.id, skillName: '火候控制', level: 72 },
			{ userId: user1.id, skillName: '调味搭配', level: 90 },
			{ userId: user1.id, skillName: '摆盘艺术', level: 65 },
			{ userId: user1.id, skillName: '食材选择', level: 78 },
			{ userId: user1.id, skillName: '营养搭配', level: 60 }
		]
	});

	// 创建用户成就
	await prisma.userAchievement.createMany({
		data: [
			{
				userId: user1.id,
				achievementType: 'cooking',
				title: '初级厨师',
				description: '完成第一道菜',
				earnedAt: new Date('2024-01-15')
			},
			{
				userId: user1.id,
				achievementType: 'skill',
				title: '刀工达人',
				description: '掌握基本刀法',
				earnedAt: new Date('2024-01-18')
			},
			{
				userId: user1.id,
				achievementType: 'knowledge',
				title: '调味师',
				description: '学会基本调味',
				earnedAt: new Date('2024-01-20')
			}
		]
	});

	console.log('✅ 种子数据创建完成！');
	console.log('测试账户：');
	console.log('邮箱: chef@example.com 密码: 123456');
	console.log('邮箱: admin@example.com 密码: 123456');
}

main()
	.catch((e) => {
		console.error(e);
		process.exit(1);
	})
	.finally(async () => {
		await prisma.$disconnect();
	}); 