<script lang="ts">
	import { onMount } from 'svelte';
	import { User, Calendar, TrendingUp, Award, BookOpen, ChefHat, Heart, Clock, Edit3, Camera } from 'lucide-svelte';
	import { animate, stagger } from 'animejs';

	let userInfo = {
		name: '厨艺爱好者',
		email: 'user@example.com',
		joinDate: '2023-12-01',
		avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
		bio: '热爱烹饪，喜欢尝试各种菜系，追求美食与健康的平衡。',
		level: 'intermediate',
		points: 2850,
		badges: ['初级厨师', '刀工达人', '调味师']
	};

	let stats = [
		{ label: '完成菜谱', value: 24, icon: ChefHat, color: 'text-orange-400' },
		{ label: '学习时长', value: '48h', icon: Clock, color: 'text-blue-400' },
		{ label: '收藏菜谱', value: 12, icon: Heart, color: 'text-red-400' },
		{ label: '获得成就', value: 8, icon: Award, color: 'text-yellow-400' }
	];

	let recentActivities = [
		{
			type: 'recipe',
			title: '完成了「宫保鸡丁」',
			description: '获得了5分经验值',
			time: '2小时前',
			icon: ChefHat
		},
		{
			type: 'course',
			title: '开始学习「意式面食制作」',
			description: '课程进度 35%',
			time: '1天前',
			icon: BookOpen
		},
		{
			type: 'achievement',
			title: '获得成就「调味师」',
			description: '掌握了基本调味技巧',
			time: '3天前',
			icon: Award
		},
		{
			type: 'knowledge',
			title: '添加了知识「川菜烹饪技巧」',
			description: '丰富了个人知识库',
			time: '5天前',
			icon: BookOpen
		}
	];

	let favoriteRecipes = [
		{
			id: 1,
			name: '宫保鸡丁',
			image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=200&h=150&fit=crop',
			difficulty: '中等',
			rating: 4.8
		},
		{
			id: 2,
			name: '意式千层面',
			image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=200&h=150&fit=crop',
			difficulty: '困难',
			rating: 4.6
		},
		{
			id: 3,
			name: '日式照烧鸡腿',
			image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=200&h=150&fit=crop',
			difficulty: '简单',
			rating: 4.9
		}
	];

	onMount(() => {
		// 页面加载动画
		animate('.profile-header', {
			opacity: [0, 1],
			translateY: [-30, 0],
			duration: 600,
			easing: 'easeOutExpo'
		});

		animate('.stat-card', {
			opacity: [0, 1],
			translateY: [50, 0],
			scale: [0.9, 1],
			duration: 800,
			delay: stagger(100),
			easing: 'easeOutExpo'
		});

		animate('.activity-item', {
			opacity: [0, 1],
			translateX: [-30, 0],
			duration: 600,
			delay: stagger(100),
			easing: 'easeOutExpo'
		});

		animate('.recipe-card', {
			opacity: [0, 1],
			scale: [0.9, 1],
			duration: 600,
			delay: stagger(150),
			easing: 'easeOutExpo'
		});
	});

	function getLevelColor(level: string) {
		switch (level) {
			case 'beginner': return 'text-green-400 bg-green-500/20';
			case 'intermediate': return 'text-yellow-400 bg-yellow-500/20';
			case 'advanced': return 'text-red-400 bg-red-500/20';
			default: return 'text-gray-400 bg-gray-500/20';
		}
	}

	function getLevelName(level: string) {
		switch (level) {
			case 'beginner': return '初级厨师';
			case 'intermediate': return '中级厨师';
			case 'advanced': return '高级厨师';
			default: return '新手';
		}
	}

	function getActivityColor(type: string) {
		switch (type) {
			case 'recipe': return 'text-orange-400 bg-orange-500/20';
			case 'course': return 'text-blue-400 bg-blue-500/20';
			case 'achievement': return 'text-yellow-400 bg-yellow-500/20';
			case 'knowledge': return 'text-purple-400 bg-purple-500/20';
			default: return 'text-gray-400 bg-gray-500/20';
		}
	}
</script>

<div class="h-full flex flex-col space-y-6">
	<!-- 个人信息卡片 -->
	<div class="profile-header glass rounded-2xl p-6">
		<div class="flex flex-col md:flex-row items-start md:items-center space-y-4 md:space-y-0 md:space-x-6">
			<!-- 头像 -->
			<div class="relative">
				<img 
					src={userInfo.avatar} 
					alt={userInfo.name}
					class="w-24 h-24 rounded-2xl object-cover"
				/>
				<button class="absolute -bottom-2 -right-2 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center hover:scale-110 transition-all duration-300">
					<Camera class="w-4 h-4 text-white" />
				</button>
			</div>

			<!-- 用户信息 -->
			<div class="flex-1">
				<div class="flex items-center space-x-3 mb-2">
					<h1 class="text-2xl font-bold text-white">{userInfo.name}</h1>
					<span class="px-3 py-1 rounded-full text-sm font-medium {getLevelColor(userInfo.level)}">
						{getLevelName(userInfo.level)}
					</span>
				</div>
				<p class="text-gray-400 mb-2">{userInfo.email}</p>
				<p class="text-gray-300 mb-4 max-w-2xl">{userInfo.bio}</p>
				
				<!-- 成就徽章 -->
				<div class="flex flex-wrap gap-2 mb-4">
					{#each userInfo.badges as badge}
						<span class="px-3 py-1 bg-white/10 text-gray-300 rounded-lg text-sm flex items-center space-x-1">
							<Award class="w-3 h-3" />
							<span>{badge}</span>
						</span>
					{/each}
				</div>

				<div class="flex items-center space-x-4 text-sm text-gray-400">
					<div class="flex items-center space-x-1">
						<Calendar class="w-4 h-4" />
						<span>加入于 {new Date(userInfo.joinDate).toLocaleDateString()}</span>
					</div>
					<div class="flex items-center space-x-1">
						<TrendingUp class="w-4 h-4" />
						<span>{userInfo.points} 经验值</span>
					</div>
				</div>
			</div>

			<!-- 编辑按钮 -->
			<button class="btn-primary px-6 py-3 rounded-xl flex items-center space-x-2 hover:scale-105 transition-all duration-300">
				<Edit3 class="w-4 h-4" />
				<span>编辑资料</span>
			</button>
		</div>
	</div>

	<!-- 统计数据 -->
	<div class="grid grid-cols-2 md:grid-cols-4 gap-4">
		{#each stats as stat}
			<div class="stat-card glass rounded-2xl p-6 text-center hover:scale-105 transition-all duration-300">
				<div class="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center mx-auto mb-3">
					<svelte:component this={stat.icon} class="w-6 h-6 text-white" />
				</div>
				<div class="text-2xl font-bold {stat.color} mb-1">{stat.value}</div>
				<div class="text-sm text-gray-400">{stat.label}</div>
			</div>
		{/each}
	</div>

	<!-- 主要内容区域 -->
	<div class="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-6 overflow-hidden">
		<!-- 最近活动 -->
		<div class="lg:col-span-2 glass rounded-2xl p-6 overflow-hidden">
			<h2 class="text-xl font-bold text-white mb-6 flex items-center space-x-2">
				<Clock class="w-5 h-5 text-orange-400" />
				<span>最近活动</span>
			</h2>
			<div class="h-full overflow-y-auto space-y-4 pr-2">
				{#each recentActivities as activity}
					<div class="activity-item flex items-start space-x-4 p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300">
						<div class="w-10 h-10 rounded-xl flex items-center justify-center {getActivityColor(activity.type)}">
							<svelte:component this={activity.icon} class="w-5 h-5" />
						</div>
						<div class="flex-1">
							<h3 class="text-white font-medium mb-1">{activity.title}</h3>
							<p class="text-gray-400 text-sm mb-2">{activity.description}</p>
							<span class="text-xs text-gray-500">{activity.time}</span>
						</div>
					</div>
				{/each}
			</div>
		</div>

		<!-- 收藏菜谱 -->
		<div class="glass rounded-2xl p-6 overflow-hidden">
			<h2 class="text-xl font-bold text-white mb-6 flex items-center space-x-2">
				<Heart class="w-5 h-5 text-red-400" />
				<span>收藏菜谱</span>
			</h2>
			<div class="space-y-4">
				{#each favoriteRecipes as recipe}
					<div class="recipe-card bg-white/5 rounded-xl overflow-hidden hover:bg-white/10 transition-all duration-300 cursor-pointer">
						<div class="flex items-center space-x-3 p-3">
							<img 
								src={recipe.image} 
								alt={recipe.name}
								class="w-16 h-12 rounded-lg object-cover"
							/>
							<div class="flex-1 min-w-0">
								<h3 class="text-white font-medium truncate">{recipe.name}</h3>
								<div class="flex items-center justify-between mt-1">
									<span class="text-xs text-gray-400">{recipe.difficulty}</span>
									<div class="flex items-center space-x-1">
										<span class="text-xs text-yellow-400">★</span>
										<span class="text-xs text-gray-400">{recipe.rating}</span>
									</div>
								</div>
							</div>
						</div>
					</div>
				{/each}
				
				<button class="w-full p-3 border-2 border-dashed border-gray-600 rounded-xl text-gray-400 hover:border-orange-500 hover:text-orange-400 transition-all duration-300 text-sm">
					查看全部收藏
				</button>
			</div>
		</div>
	</div>

	<!-- 技能进度 -->
	<div class="glass rounded-2xl p-6">
		<h2 class="text-xl font-bold text-white mb-6">技能进度</h2>
		<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
			<div class="text-center">
				<div class="relative w-20 h-20 mx-auto mb-3">
					<svg class="w-20 h-20 transform -rotate-90" viewBox="0 0 36 36">
						<path
							class="text-gray-700"
							stroke="currentColor"
							stroke-width="3"
							fill="none"
							d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
						/>
						<path
							class="text-orange-500"
							stroke="currentColor"
							stroke-width="3"
							stroke-dasharray="85, 100"
							stroke-linecap="round"
							fill="none"
							d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
						/>
					</svg>
					<div class="absolute inset-0 flex items-center justify-center">
						<span class="text-lg font-bold text-orange-400">85%</span>
					</div>
				</div>
				<h3 class="text-white font-medium">刀工技法</h3>
			</div>
			
			<div class="text-center">
				<div class="relative w-20 h-20 mx-auto mb-3">
					<svg class="w-20 h-20 transform -rotate-90" viewBox="0 0 36 36">
						<path
							class="text-gray-700"
							stroke="currentColor"
							stroke-width="3"
							fill="none"
							d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
						/>
						<path
							class="text-blue-500"
							stroke="currentColor"
							stroke-width="3"
							stroke-dasharray="72, 100"
							stroke-linecap="round"
							fill="none"
							d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
						/>
					</svg>
					<div class="absolute inset-0 flex items-center justify-center">
						<span class="text-lg font-bold text-blue-400">72%</span>
					</div>
				</div>
				<h3 class="text-white font-medium">火候控制</h3>
			</div>
			
			<div class="text-center">
				<div class="relative w-20 h-20 mx-auto mb-3">
					<svg class="w-20 h-20 transform -rotate-90" viewBox="0 0 36 36">
						<path
							class="text-gray-700"
							stroke="currentColor"
							stroke-width="3"
							fill="none"
							d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
						/>
						<path
							class="text-green-500"
							stroke="currentColor"
							stroke-width="3"
							stroke-dasharray="90, 100"
							stroke-linecap="round"
							fill="none"
							d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
						/>
					</svg>
					<div class="absolute inset-0 flex items-center justify-center">
						<span class="text-lg font-bold text-green-400">90%</span>
					</div>
				</div>
				<h3 class="text-white font-medium">调味搭配</h3>
			</div>
		</div>
	</div>
</div> 