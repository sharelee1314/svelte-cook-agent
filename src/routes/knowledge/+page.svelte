<script lang="ts">
	import { onMount } from 'svelte';
	import { Upload, Search, Filter, Plus, BookOpen, FileText, Tag, Trash2, Edit3 } from 'lucide-svelte';
	import { animate, stagger } from 'animejs';

	let searchQuery = '';
	let selectedCategory = 'all';
	let knowledgeItems = [
		{
			id: 1,
			title: '川菜烹饪技巧大全',
			category: '技法',
			tags: ['川菜', '辣椒', '调料'],
			content: '川菜以麻辣鲜香著称，主要调料包括豆瓣酱、花椒...',
			createdAt: new Date('2024-01-15'),
			type: 'document'
		},
		{
			id: 2,
			title: '意大利面制作指南',
			category: '菜谱',
			tags: ['意式', '面食', '西餐'],
			content: '正宗的意大利面需要选择优质的杜兰小麦制作...',
			createdAt: new Date('2024-01-10'),
			type: 'recipe'
		},
		{
			id: 3,
			title: '食材保存方法',
			category: '知识',
			tags: ['保存', '新鲜', '冷藏'],
			content: '不同食材的保存方法各不相同，蔬菜类应该...',
			createdAt: new Date('2024-01-08'),
			type: 'tips'
		}
	];

	let categories = ['all', '技法', '菜谱', '知识', '食材'];
	let isUploadModalOpen = false;
	let dragOver = false;

	onMount(() => {
		// 页面加载动画
		animate('.knowledge-header', {
			opacity: [0, 1],
			translateY: [-30, 0],
			duration: 600,
			easing: 'easeOutExpo'
		});

		animate('.knowledge-card', {
			opacity: [0, 1],
			translateY: [50, 0],
			duration: 800,
			delay: stagger(100),
			easing: 'easeOutExpo'
		});

		animate('.upload-zone', {
			opacity: [0, 1],
			scale: [0.9, 1],
			duration: 600,
			delay: 300,
			easing: 'easeOutExpo'
		});
	});

	function handleDragOver(event: DragEvent) {
		event.preventDefault();
		dragOver = true;
	}

	function handleDragLeave() {
		dragOver = false;
	}

	function handleDrop(event: DragEvent) {
		event.preventDefault();
		dragOver = false;
		// 处理文件上传
		const files = event.dataTransfer?.files;
		if (files) {
			console.log('上传文件:', files);
		}
	}

	function openUploadModal() {
		isUploadModalOpen = true;
	}

	function closeUploadModal() {
		isUploadModalOpen = false;
	}

	function getTypeIcon(type: string) {
		switch (type) {
			case 'recipe': return '🍳';
			case 'tips': return '💡';
			case 'document': return '📚';
			default: return '📄';
		}
	}

	$: filteredItems = knowledgeItems.filter(item => {
		const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
			item.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
			item.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
		
		const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
		
		return matchesSearch && matchesCategory;
	});
</script>

<div class="h-full flex flex-col space-y-6">
	<!-- 页面头部 -->
	<header class="knowledge-header glass rounded-2xl p-6">
		<div class="flex items-center justify-between">
			<div>
				<h1 class="text-3xl font-bold gradient-text mb-2">知识库管理</h1>
				<p class="text-gray-400">管理你的烹饪知识和菜谱收藏</p>
			</div>
			<button 
				on:click={openUploadModal}
				class="btn-primary px-6 py-3 rounded-xl flex items-center space-x-2 hover:scale-105 transition-all duration-300"
			>
				<Plus class="w-5 h-5" />
				<span>添加知识</span>
			</button>
		</div>
	</header>

	<!-- 搜索和筛选区域 -->
	<div class="glass rounded-2xl p-6">
		<div class="flex flex-col lg:flex-row gap-4">
			<!-- 搜索框 -->
			<div class="flex-1 relative">
				<Search class="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
				<input
					bind:value={searchQuery}
					type="text"
					placeholder="搜索知识库..."
					class="w-full pl-12 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-orange-500/50 focus:bg-white/10 transition-all duration-300"
				/>
			</div>

			<!-- 分类筛选 -->
			<div class="flex items-center space-x-2">
				<Filter class="w-5 h-5 text-gray-400" />
				<select 
					bind:value={selectedCategory}
					class="bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orange-500/50"
				>
					{#each categories as category}
						<option value={category} class="bg-gray-800">
							{category === 'all' ? '全部分类' : category}
						</option>
					{/each}
				</select>
			</div>
		</div>

		<!-- 统计信息 -->
		<div class="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
			<div class="flex items-center space-x-6 text-sm text-gray-400">
				<span>共 {knowledgeItems.length} 条知识</span>
				<span>筛选结果: {filteredItems.length} 条</span>
			</div>
			<div class="flex items-center space-x-2 text-sm text-gray-400">
				<div class="w-2 h-2 bg-green-500 rounded-full"></div>
				<span>知识库已同步</span>
			</div>
		</div>
	</div>

	<!-- 知识列表 -->
	<div class="flex-1 overflow-hidden">
		<div class="h-full overflow-y-auto space-y-4 pr-2">
			{#each filteredItems as item (item.id)}
				<div class="knowledge-card glass rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 group">
					<div class="flex items-start justify-between">
						<div class="flex-1">
							<div class="flex items-center space-x-3 mb-3">
								<span class="text-2xl">{getTypeIcon(item.type)}</span>
								<div>
									<h3 class="text-xl font-semibold text-white group-hover:text-orange-400 transition-colors duration-300">
										{item.title}
									</h3>
									<div class="flex items-center space-x-2 text-sm text-gray-400 mt-1">
										<span class="px-2 py-1 bg-orange-500/20 text-orange-400 rounded-lg">
											{item.category}
										</span>
										<span>•</span>
										<span>{item.createdAt.toLocaleDateString()}</span>
									</div>
								</div>
							</div>

							<p class="text-gray-300 leading-relaxed mb-4 line-clamp-2">
								{item.content}
							</p>

							<!-- 标签 -->
							<div class="flex flex-wrap gap-2 mb-4">
								{#each item.tags as tag}
									<span class="inline-flex items-center space-x-1 px-3 py-1 bg-white/5 text-gray-300 rounded-lg text-sm">
										<Tag class="w-3 h-3" />
										<span>{tag}</span>
									</span>
								{/each}
							</div>
						</div>

						<!-- 操作按钮 -->
						<div class="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
							<button class="p-2 bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 rounded-lg transition-all duration-300 hover:scale-105">
								<Edit3 class="w-4 h-4" />
							</button>
							<button class="p-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-all duration-300 hover:scale-105">
								<Trash2 class="w-4 h-4" />
							</button>
						</div>
					</div>
				</div>
			{/each}

			{#if filteredItems.length === 0}
				<div class="glass rounded-2xl p-12 text-center">
					<BookOpen class="w-16 h-16 text-gray-400 mx-auto mb-4" />
					<h3 class="text-xl font-semibold text-gray-300 mb-2">暂无相关知识</h3>
					<p class="text-gray-400 mb-6">尝试调整搜索条件或添加新的知识内容</p>
					<button 
						on:click={openUploadModal}
						class="btn-primary px-6 py-3 rounded-xl"
					>
						添加第一条知识
					</button>
				</div>
			{/if}
		</div>
	</div>
</div>

<!-- 上传模态框 -->
{#if isUploadModalOpen}
	<div class="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
		<div class="glass rounded-2xl p-8 w-full max-w-2xl">
			<h2 class="text-2xl font-bold gradient-text mb-6">添加新知识</h2>
			
			<!-- 拖拽上传区域 -->
			<div 
				class="upload-zone border-2 border-dashed {dragOver ? 'border-orange-500 bg-orange-500/10' : 'border-white/20'} rounded-2xl p-12 text-center transition-all duration-300"
				on:dragover={handleDragOver}
				on:dragleave={handleDragLeave}
				on:drop={handleDrop}
			>
				<Upload class="w-16 h-16 text-gray-400 mx-auto mb-4" />
				<h3 class="text-xl font-semibold text-white mb-2">
					{dragOver ? '释放文件以上传' : '拖拽文件到此处'}
				</h3>
				<p class="text-gray-400 mb-6">
					支持 PDF, DOC, TXT, MD 等格式，最大 10MB
				</p>
				<button class="btn-primary px-6 py-3 rounded-xl">
					选择文件
				</button>
			</div>

			<!-- 手动添加表单 -->
			<div class="mt-8 pt-8 border-t border-white/10">
				<h3 class="text-lg font-semibold text-white mb-4">或手动添加</h3>
				<div class="space-y-4">
					<input
						type="text"
						placeholder="知识标题"
						class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-orange-500/50"
					/>
					<select class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-orange-500/50">
						<option value="" class="bg-gray-800">选择分类</option>
						{#each categories.slice(1) as category}
							<option value={category} class="bg-gray-800">{category}</option>
						{/each}
					</select>
					<textarea
						placeholder="知识内容"
						rows="4"
						class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-orange-500/50 resize-none"
					></textarea>
					<input
						type="text"
						placeholder="标签 (用逗号分隔)"
						class="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-orange-500/50"
					/>
				</div>
			</div>

			<!-- 模态框按钮 -->
			<div class="flex justify-end space-x-4 mt-8">
				<button 
					on:click={closeUploadModal}
					class="px-6 py-3 bg-white/5 hover:bg-white/10 text-gray-300 rounded-xl transition-all duration-300"
				>
					取消
				</button>
				<button class="btn-primary px-6 py-3 rounded-xl">
					保存知识
				</button>
			</div>
		</div>
	</div>
{/if}

<style>
	.line-clamp-2 {
		display: -webkit-box;
		-webkit-line-clamp: 2;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}
</style> 