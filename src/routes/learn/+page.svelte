<script lang="ts">
	import { onMount } from 'svelte';
	import { BookOpen, Play, Clock, Star, Award, TrendingUp, Users, ChefHat } from 'lucide-svelte';
	import { animate, stagger } from 'animejs';

	let activeTab = 'courses';
	let courses = [
		{
			id: 1,
			title: '中式炒菜基础',
			instructor: '张大厨',
			duration: '2小时30分',
			difficulty: '初级',
			rating: 4.8,
			students: 1250,
			thumbnail: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=250&fit=crop',
			description: '学习中式炒菜的基本技法，掌握火候控制和调味技巧',
			progress: 0,
			lessons: 8
		},
		{
			id: 2,
			title: '意式面食制作',
			instructor: 'Marco Chef',
			duration: '3小时15分',
			difficulty: '中级',
			rating: 4.9,
			students: 890,
			thumbnail: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400&h=250&fit=crop',
			description: '从面团制作到经典酱料，全面掌握意式面食精髓',
			progress: 35,
			lessons: 12
		},
		{
			id: 3,
			title: '日式料理入门',
			instructor: '田中老师',
			duration: '1小时45分',
			difficulty: '初级',
			rating: 4.7,
			students: 1580,
			thumbnail: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=250&fit=crop',
			description: '学习日式料理的基本理念和制作技巧',
			progress: 100,
			lessons: 6
		}
	];

	let skills = [
		{ name: '刀工技法', level: 85, icon: '🔪' },
		{ name: '火候控制', level: 72, icon: '🔥' },
		{ name: '调味搭配', level: 90, icon: '🧂' },
		{ name: '摆盘艺术', level: 65, icon: '🎨' },
		{ name: '食材选择', level: 78, icon: '🥬' },
		{ name: '营养搭配', level: 60, icon: '💪' }
	];

	let achievements = [
		{ title: '初级厨师', description: '完成第一道菜', date: '2024-01-15', icon: '👨‍🍳' },
		{ title: '刀工达人', description: '掌握基本刀法', date: '2024-01-18', icon: '🔪' },
		{ title: '调味师', description: '学会基本调味', date: '2024-01-20', icon: '🧂' }
	];

	onMount(() => {
		animate('.learn-header', {
			opacity: [0, 1],
			translateY: [-30, 0],
			duration: 600,
			easing: 'easeOutExpo'
		});

		animate('.course-card', {
			opacity: [0, 1],
			translateY: [50, 0],
			scale: [0.9, 1],
			duration: 800,
			delay: stagger(100),
			easing: 'easeOutExpo'
		});

		animate('.skill-item', {
			opacity: [0, 1],
			translateX: [-30, 0],
			duration: 600,
			delay: stagger(50),
			easing: 'easeOutExpo'
		});
	});

	function getDifficultyColor(difficulty: string) {
		switch (difficulty) {
			case '初级': return 'text-green-400 bg-green-500/20';
			case '中级': return 'text-yellow-400 bg-yellow-500/20';
			case '高级': return 'text-red-400 bg-red-500/20';
			default: return 'text-gray-400 bg-gray-500/20';
		}
	}
</script>

<div class="h-full flex flex-col space-y-6">
	<!-- 页面头部 -->
	<header class="learn-header glass rounded-2xl p-6">
		<div class="flex items-center justify-between">
			<div class="flex items-center space-x-4">
				<div class="w-12 h-12 rounded-xl bg-gradient-to-br from-green-400 to-blue-500 flex items-center justify-center pulse-glow">
					<BookOpen class="w-7 h-7 text-white" />
				</div>
				<div>
					<h1 class="text-3xl font-bold gradient-text mb-2">学习中心</h1>
					<p class="text-gray-400">提升你的烹饪技能，成为厨艺达人</p>
				</div>
			</div>
			<div class="flex items-center space-x-4">
				<div class="text-center">
					<div class="text-2xl font-bold text-orange-400">12</div>
					<div class="text-xs text-gray-400">已完成课程</div>
				</div>
				<div class="text-center">
					<div class="text-2xl font-bold text-green-400">85%</div>
					<div class="text-xs text-gray-400">平均完成度</div>
				</div>
			</div>
		</div>
	</header>

	<!-- 标签页导航 -->
	<div class="glass rounded-2xl p-2">
		<div class="flex space-x-1">
			{#each [
				{ key: 'courses', label: '课程', icon: BookOpen },
				{ key: 'skills', label: '技能', icon: TrendingUp },
				{ key: 'achievements', label: '成就', icon: Award }
			] as tab}
				<button
					on:click={() => activeTab = tab.key}
					class="flex-1 flex items-center justify-center space-x-2 px-4 py-3 rounded-xl transition-all duration-300 {activeTab === tab.key ? 'bg-gradient-to-r from-orange-500/20 to-pink-500/20 text-orange-400 border border-orange-500/30' : 'text-gray-400 hover:text-white hover:bg-white/5'}"
				>
					<svelte:component this={tab.icon} class="w-5 h-5" />
					<span class="font-medium">{tab.label}</span>
				</button>
			{/each}
		</div>
	</div>

	<!-- 内容区域 -->
	<div class="flex-1 overflow-hidden">
		{#if activeTab === 'courses'}
			<div class="h-full overflow-y-auto space-y-6">
				<div class="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
					{#each courses as course (course.id)}
						<div class="course-card glass rounded-2xl overflow-hidden hover:scale-105 transition-all duration-300 group">
							<!-- 课程缩略图 -->
							<div class="relative h-40 overflow-hidden">
								<img 
									src={course.thumbnail} 
									alt={course.title}
									class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
								/>
								<div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
								
								<!-- 播放按钮 -->
								<div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
									<div class="w-16 h-16 bg-orange-500 rounded-full flex items-center justify-center hover:scale-110 transition-transform duration-300 cursor-pointer">
										<Play class="w-8 h-8 text-white ml-1" />
									</div>
								</div>

								<!-- 难度标签 -->
								<div class="absolute top-4 left-4">
									<span class="px-3 py-1 rounded-full text-sm font-medium {getDifficultyColor(course.difficulty)}">
										{course.difficulty}
									</span>
								</div>

								<!-- 进度 -->
								{#if course.progress > 0}
									<div class="absolute bottom-0 left-0 right-0 h-1 bg-black/30">
										<div class="h-full bg-orange-500" style="width: {course.progress}%"></div>
									</div>
								{/if}
							</div>

							<!-- 课程信息 -->
							<div class="p-6">
								<h3 class="text-xl font-bold text-white mb-2 group-hover:text-orange-400 transition-colors duration-300">
									{course.title}
								</h3>
								
								<p class="text-gray-300 text-sm mb-4 line-clamp-2">
									{course.description}
								</p>

								<!-- 讲师和评分 -->
								<div class="flex items-center justify-between mb-4">
									<div class="flex items-center space-x-2">
										<ChefHat class="w-4 h-4 text-gray-400" />
										<span class="text-sm text-gray-300">{course.instructor}</span>
									</div>
									<div class="flex items-center space-x-1">
										<Star class="w-4 h-4 text-yellow-400 fill-current" />
										<span class="text-sm text-gray-300">{course.rating}</span>
									</div>
								</div>

								<!-- 课程统计 -->
								<div class="flex items-center justify-between text-sm text-gray-400 mb-4">
									<div class="flex items-center space-x-1">
										<Clock class="w-4 h-4" />
										<span>{course.duration}</span>
									</div>
									<div class="flex items-center space-x-1">
										<Users class="w-4 h-4" />
										<span>{course.students}人学习</span>
									</div>
									<div class="flex items-center space-x-1">
										<BookOpen class="w-4 h-4" />
										<span>{course.lessons}课时</span>
									</div>
								</div>

								<!-- 操作按钮 -->
								<div class="flex space-x-2">
									{#if course.progress === 0}
										<button class="flex-1 btn-primary py-2 rounded-lg text-sm font-medium hover:scale-105 transition-all duration-300">
											开始学习
										</button>
									{:else if course.progress === 100}
										<button class="flex-1 bg-green-500/20 text-green-400 py-2 rounded-lg text-sm font-medium hover:scale-105 transition-all duration-300">
											已完成
										</button>
									{:else}
										<button class="flex-1 btn-primary py-2 rounded-lg text-sm font-medium hover:scale-105 transition-all duration-300">
											继续学习 ({course.progress}%)
										</button>
									{/if}
								</div>
							</div>
						</div>
					{/each}
				</div>
			</div>
		{:else if activeTab === 'skills'}
			<div class="h-full overflow-y-auto space-y-6">
				<div class="glass rounded-2xl p-6">
					<h2 class="text-2xl font-bold text-white mb-6">技能等级</h2>
					<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
						{#each skills as skill}
							<div class="skill-item bg-white/5 rounded-xl p-4 hover:bg-white/10 transition-all duration-300">
								<div class="flex items-center justify-between mb-3">
									<div class="flex items-center space-x-3">
										<span class="text-2xl">{skill.icon}</span>
										<span class="text-white font-medium">{skill.name}</span>
									</div>
									<span class="text-orange-400 font-bold">{skill.level}%</span>
								</div>
								<div class="w-full bg-gray-700 rounded-full h-2">
									<div 
										class="bg-gradient-to-r from-orange-500 to-pink-500 h-2 rounded-full transition-all duration-1000"
										style="width: {skill.level}%"
									></div>
								</div>
							</div>
						{/each}
					</div>
				</div>

				<!-- 推荐提升 -->
				<div class="glass rounded-2xl p-6">
					<h3 class="text-xl font-semibold text-white mb-4">推荐提升</h3>
					<div class="space-y-3">
						<div class="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300">
							<div class="flex items-center space-x-3">
								<span class="text-xl">🎨</span>
								<div>
									<h4 class="text-white font-medium">摆盘艺术进阶</h4>
									<p class="text-sm text-gray-400">提升你的摆盘技巧</p>
								</div>
							</div>
							<button class="btn-primary px-4 py-2 rounded-lg text-sm hover:scale-105 transition-all duration-300">
								开始学习
							</button>
						</div>
						<div class="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300">
							<div class="flex items-center space-x-3">
								<span class="text-xl">💪</span>
								<div>
									<h4 class="text-white font-medium">营养搭配原理</h4>
									<p class="text-sm text-gray-400">学习科学的营养搭配</p>
								</div>
							</div>
							<button class="btn-primary px-4 py-2 rounded-lg text-sm hover:scale-105 transition-all duration-300">
								开始学习
							</button>
						</div>
					</div>
				</div>
			</div>
		{:else if activeTab === 'achievements'}
			<div class="h-full overflow-y-auto space-y-6">
				<div class="glass rounded-2xl p-6">
					<h2 class="text-2xl font-bold text-white mb-6">我的成就</h2>
					<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
						{#each achievements as achievement}
							<div class="bg-white/5 rounded-xl p-6 hover:bg-white/10 transition-all duration-300 text-center">
								<div class="text-4xl mb-3">{achievement.icon}</div>
								<h3 class="text-white font-semibold mb-2">{achievement.title}</h3>
								<p class="text-gray-400 text-sm mb-3">{achievement.description}</p>
								<span class="text-xs text-gray-500">{achievement.date}</span>
							</div>
						{/each}
					</div>
				</div>

				<!-- 进度统计 -->
				<div class="glass rounded-2xl p-6">
					<h3 class="text-xl font-semibold text-white mb-4">学习统计</h3>
					<div class="grid grid-cols-2 md:grid-cols-4 gap-4">
						<div class="text-center">
							<div class="text-3xl font-bold text-orange-400 mb-1">12</div>
							<div class="text-sm text-gray-400">完成课程</div>
						</div>
						<div class="text-center">
							<div class="text-3xl font-bold text-green-400 mb-1">48</div>
							<div class="text-sm text-gray-400">学习时长(小时)</div>
						</div>
						<div class="text-center">
							<div class="text-3xl font-bold text-blue-400 mb-1">6</div>
							<div class="text-sm text-gray-400">掌握技能</div>
						</div>
						<div class="text-center">
							<div class="text-3xl font-bold text-purple-400 mb-1">3</div>
							<div class="text-sm text-gray-400">获得成就</div>
						</div>
					</div>
				</div>
			</div>
		{/if}
	</div>
</div>

<style>
	.line-clamp-2 {
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}
</style> 