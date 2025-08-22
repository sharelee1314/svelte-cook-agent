<script lang="ts">
	import { onMount } from 'svelte';
	import { Clock, Users, Star, Heart, ChefHat, Search, Filter, Plus } from 'lucide-svelte';
	import { animate, stagger } from 'animejs';

	let searchQuery = '';
	let selectedDifficulty = 'all';
	let selectedCuisine = 'all';
	let recipes = [
		{
			id: 1,
			name: '宫保鸡丁',
			image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=400&h=300&fit=crop',
			difficulty: '中等',
			cookTime: 25,
			servings: 4,
			rating: 4.8,
			cuisine: '川菜',
			tags: ['下饭菜', '经典', '家常'],
			description: '经典川菜，鸡肉嫩滑，花生酥脆，口感丰富。',
			ingredients: ['鸡胸肉 300g', '花生米 100g', '干辣椒 10个', '花椒 1茶匙'],
			liked: false
		},
		{
			id: 2,
			name: '意式千层面',
			image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=400&h=300&fit=crop',
			difficulty: '困难',
			cookTime: 90,
			servings: 6,
			rating: 4.6,
			cuisine: '意式',
			tags: ['烘焙', '芝士', '西餐'],
			description: '层次丰富的意式经典，芝士香浓，肉酱浓郁。',
			ingredients: ['千层面片 12片', '牛肉末 500g', '马苏里拉芝士 200g', '番茄酱 300ml'],
			liked: true
		},
		{
			id: 3,
			name: '日式照烧鸡腿',
			image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=400&h=300&fit=crop',
			difficulty: '简单',
			cookTime: 20,
			servings: 2,
			rating: 4.9,
			cuisine: '日式',
			tags: ['快手菜', '照烧', '鸡肉'],
			description: '简单易做的日式料理，甜咸适中，色泽诱人。',
			ingredients: ['鸡腿 2只', '生抽 3勺', '老抽 1勺', '蜂蜜 2勺'],
			liked: false
		},
		{
			id: 4,
			name: '法式洋葱汤',
			image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop',
			difficulty: '中等',
			cookTime: 45,
			servings: 4,
			rating: 4.4,
			cuisine: '法式',
			tags: ['汤品', '温暖', '经典'],
			description: '法式经典汤品，洋葱香甜，芝士浓郁。',
			ingredients: ['洋葱 4个', '黄油 50g', '牛肉汤 1L', '法棍面包 4片'],
			liked: true
		}
	];

	let difficulties = ['all', '简单', '中等', '困难'];
	let cuisines = ['all', '川菜', '粤菜', '意式', '日式', '法式', '美式'];

	onMount(() => {
		// 页面加载动画
		animate('.recipes-header', {
			opacity: [0, 1],
			translateY: [-30, 0],
			duration: 600,
			easing: 'easeOutExpo'
		});

		animate('.recipe-card', {
			opacity: [0, 1],
			translateY: [50, 0],
			scale: [0.9, 1],
			duration: 800,
			delay: stagger(100),
			easing: 'easeOutExpo'
		});

		animate('.filter-section', {
			opacity: [0, 1],
			translateY: [20, 0],
			duration: 600,
			delay: 200,
			easing: 'easeOutExpo'
		});
	});

	function toggleLike(recipeId: number) {
		recipes = recipes.map(recipe => 
			recipe.id === recipeId 
				? { ...recipe, liked: !recipe.liked }
				: recipe
		);
	}

	function getDifficultyColor(difficulty: string) {
		switch (difficulty) {
			case '简单': return 'text-green-400 bg-green-500/20';
			case '中等': return 'text-yellow-400 bg-yellow-500/20';
			case '困难': return 'text-red-400 bg-red-500/20';
			default: return 'text-gray-400 bg-gray-500/20';
		}
	}

	$: filteredRecipes = recipes.filter(recipe => {
		const matchesSearch = recipe.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
			recipe.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
			recipe.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
		
		const matchesDifficulty = selectedDifficulty === 'all' || recipe.difficulty === selectedDifficulty;
		const matchesCuisine = selectedCuisine === 'all' || recipe.cuisine === selectedCuisine;
		
		return matchesSearch && matchesDifficulty && matchesCuisine;
	});
</script>

<div class="h-full flex flex-col space-y-6">
	<!-- 页面头部 -->
	<header class="recipes-header glass rounded-2xl p-6">
		<div class="flex items-center justify-between">
			<div>
				<h1 class="text-3xl font-bold gradient-text mb-2">菜谱库</h1>
				<p class="text-gray-400">发现美味，学习烹饪技巧</p>
			</div>
			<button class="btn-primary px-6 py-3 rounded-xl flex items-center space-x-2 hover:scale-105 transition-all duration-300">
				<Plus class="w-5 h-5" />
				<span>添加菜谱</span>
			</button>
		</div>
	</header>

	<!-- 搜索和筛选区域 -->
	<div class="filter-section glass rounded-2xl p-6">
		<div class="flex flex-col lg:flex-row gap-4 mb-4">
			<!-- 搜索框 -->
			<div class="flex-1 relative">
				<Search class="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
				<input
					bind:value={searchQuery}
					type="text"
					placeholder="搜索菜谱、食材或标签..."
					class="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-orange-500/50 focus:bg-white/10 transition-all duration-300"
				/>
			</div>

			<!-- 难度筛选 -->
			<div class="flex items-center space-x-2">
				<Filter class="w-5 h-5 text-gray-400" />
				<select 
					bind:value={selectedDifficulty}
					class="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500/50"
				>
					{#each difficulties as difficulty}
						<option value={difficulty} class="bg-gray-800">
							{difficulty === 'all' ? '全部难度' : difficulty}
						</option>
					{/each}
				</select>
			</div>

			<!-- 菜系筛选 -->
			<select 
				bind:value={selectedCuisine}
				class="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500/50"
			>
				{#each cuisines as cuisine}
					<option value={cuisine} class="bg-gray-800">
						{cuisine === 'all' ? '全部菜系' : cuisine}
					</option>
				{/each}
			</select>
		</div>

		<!-- 统计信息 -->
		<div class="flex items-center justify-between pt-4 border-t border-white/10">
			<div class="flex items-center space-x-6 text-sm text-gray-400">
				<span>共 {recipes.length} 道菜谱</span>
				<span>筛选结果: {filteredRecipes.length} 道</span>
			</div>
			<div class="flex items-center space-x-4 text-sm text-gray-400">
				<div class="flex items-center space-x-1">
					<Heart class="w-4 h-4 text-red-400" />
					<span>{recipes.filter(r => r.liked).length} 收藏</span>
				</div>
			</div>
		</div>
	</div>

	<!-- 菜谱网格 -->
	<div class="flex-1 overflow-hidden">
		<div class="h-full overflow-y-auto">
			{#if filteredRecipes.length > 0}
				<div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 gap-6 pb-6">
					{#each filteredRecipes as recipe (recipe.id)}
						<div class="recipe-card glass rounded-2xl overflow-hidden hover:scale-105 transition-all duration-300 group">
							<!-- 菜谱图片 -->
							<div class="relative h-48 overflow-hidden">
								<img 
									src={recipe.image} 
									alt={recipe.name}
									class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
								/>
								<div class="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent"></div>
								
								<!-- 收藏按钮 -->
								<button 
									on:click={() => toggleLike(recipe.id)}
									class="absolute top-4 right-4 p-2 bg-black/30 backdrop-blur-sm rounded-full hover:bg-black/50 transition-all duration-300 hover:scale-110"
								>
									<Heart class="w-5 h-5 {recipe.liked ? 'text-red-400 fill-current' : 'text-white'}" />
								</button>

								<!-- 难度标签 -->
								<div class="absolute top-4 left-4">
									<span class="px-3 py-1 rounded-full text-sm font-medium {getDifficultyColor(recipe.difficulty)}">
										{recipe.difficulty}
									</span>
								</div>

								<!-- 评分 -->
								<div class="absolute bottom-4 right-4 flex items-center space-x-1 bg-black/30 backdrop-blur-sm px-3 py-1 rounded-full">
									<Star class="w-4 h-4 text-yellow-400 fill-current" />
									<span class="text-white text-sm font-medium">{recipe.rating}</span>
								</div>
							</div>

							<!-- 菜谱信息 -->
							<div class="p-6">
								<div class="flex items-center justify-between mb-2">
									<h3 class="text-xl font-bold text-white group-hover:text-orange-400 transition-colors duration-300">
										{recipe.name}
									</h3>
									<span class="px-2 py-1 bg-orange-500/20 text-orange-400 rounded-lg text-sm">
										{recipe.cuisine}
									</span>
								</div>

								<p class="text-gray-300 text-sm mb-4 line-clamp-2">
									{recipe.description}
								</p>

								<!-- 烹饪信息 -->
								<div class="flex items-center justify-between mb-4 text-sm text-gray-400">
									<div class="flex items-center space-x-1">
										<Clock class="w-4 h-4" />
										<span>{recipe.cookTime}分钟</span>
									</div>
									<div class="flex items-center space-x-1">
										<Users class="w-4 h-4" />
										<span>{recipe.servings}人份</span>
									</div>
									<div class="flex items-center space-x-1">
										<ChefHat class="w-4 h-4" />
										<span>{recipe.difficulty}</span>
									</div>
								</div>

								<!-- 标签 -->
								<div class="flex flex-wrap gap-2 mb-4">
									{#each recipe.tags.slice(0, 3) as tag}
										<span class="px-2 py-1 bg-white/5 text-gray-300 rounded-lg text-xs">
											{tag}
										</span>
									{/each}
								</div>

								<!-- 主要食材预览 -->
								<div class="mb-4">
									<h4 class="text-sm font-medium text-gray-400 mb-2">主要食材:</h4>
									<div class="text-sm text-gray-300 line-clamp-2">
										{recipe.ingredients.slice(0, 2).join(', ')}
										{#if recipe.ingredients.length > 2}
											<span class="text-gray-400">等{recipe.ingredients.length}种</span>
										{/if}
									</div>
								</div>

								<!-- 操作按钮 -->
								<div class="flex space-x-2">
									<button class="flex-1 btn-primary py-2 rounded-lg text-sm font-medium hover:scale-105 transition-all duration-300">
										查看详情
									</button>
									<button class="px-4 py-2 bg-white/5 hover:bg-white/10 text-gray-300 rounded-lg transition-all duration-300 hover:scale-105">
										<ChefHat class="w-4 h-4" />
									</button>
								</div>
							</div>
						</div>
					{/each}
				</div>
			{:else}
				<div class="glass rounded-2xl p-12 text-center">
					<ChefHat class="w-16 h-16 text-gray-400 mx-auto mb-4" />
					<h3 class="text-xl font-semibold text-gray-300 mb-2">暂无相关菜谱</h3>
					<p class="text-gray-400 mb-6">尝试调整搜索条件或添加新的菜谱</p>
					<button class="btn-primary px-6 py-3 rounded-xl">
						添加第一道菜谱
					</button>
				</div>
			{/if}
		</div>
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