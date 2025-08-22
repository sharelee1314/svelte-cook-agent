<script lang="ts">
	import { onMount } from 'svelte';
	import { Settings, User, Palette, Globe, Bell, Shield, Database, Download } from 'lucide-svelte';
	import { animate, stagger } from 'animejs';

	let darkMode = true;
	let language = 'zh-CN';
	let notifications = true;
	let autoSave = true;
	let dataSync = true;

	let settingSections = [
		{
			title: '个人设置',
			icon: User,
			items: [
				{ label: '用户名', type: 'input', value: '厨艺爱好者', key: 'username' },
				{ label: '邮箱', type: 'input', value: 'user@example.com', key: 'email' },
				{ label: '个人简介', type: 'textarea', value: '热爱烹饪，喜欢尝试各种菜系', key: 'bio' }
			]
		},
		{
			title: '界面设置',
			icon: Palette,
			items: [
				{ label: '深色模式', type: 'toggle', value: darkMode, key: 'darkMode' },
				{ label: '语言', type: 'select', value: language, key: 'language', options: [
					{ value: 'zh-CN', label: '简体中文' },
					{ value: 'en-US', label: 'English' },
					{ value: 'ja-JP', label: '日本語' }
				]}
			]
		},
		{
			title: '通知设置',
			icon: Bell,
			items: [
				{ label: '推送通知', type: 'toggle', value: notifications, key: 'notifications' },
				{ label: '邮件提醒', type: 'toggle', value: false, key: 'emailNotifications' },
				{ label: '新菜谱推荐', type: 'toggle', value: true, key: 'recipeRecommendations' }
			]
		},
		{
			title: '数据设置',
			icon: Database,
			items: [
				{ label: '自动保存', type: 'toggle', value: autoSave, key: 'autoSave' },
				{ label: '云同步', type: 'toggle', value: dataSync, key: 'dataSync' },
				{ label: '数据备份', type: 'button', key: 'backup' }
			]
		}
	];

	onMount(() => {
		// 页面加载动画
		animate('.settings-header', {
			opacity: [0, 1],
			translateY: [-30, 0],
			duration: 600,
			easing: 'easeOutExpo'
		});

		animate('.setting-section', {
			opacity: [0, 1],
			translateY: [50, 0],
			duration: 800,
			delay: stagger(100),
			easing: 'easeOutExpo'
		});
	});

	function handleToggle(key: string, value: boolean) {
		switch (key) {
			case 'darkMode':
				darkMode = value;
				break;
			case 'notifications':
				notifications = value;
				break;
			case 'autoSave':
				autoSave = value;
				break;
			case 'dataSync':
				dataSync = value;
				break;
		}
		// 这里可以添加保存设置的逻辑
		console.log(`Setting ${key} changed to:`, value);
	}

	function handleBackup() {
		console.log('开始备份数据...');
		// 这里添加数据备份逻辑
	}

	function handleExport() {
		console.log('导出设置...');
		// 这里添加设置导出逻辑
	}

	function handleImport() {
		console.log('导入设置...');
		// 这里添加设置导入逻辑
	}
</script>

<div class="h-full flex flex-col space-y-6">
	<!-- 页面头部 -->
	<header class="settings-header glass rounded-2xl p-6">
		<div class="flex items-center justify-between">
			<div class="flex items-center space-x-4">
				<div class="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center pulse-glow">
					<Settings class="w-7 h-7 text-white" />
				</div>
				<div>
					<h1 class="text-3xl font-bold gradient-text mb-2">设置</h1>
					<p class="text-gray-400">个性化你的厨艺助手体验</p>
				</div>
			</div>
			<div class="flex items-center space-x-2">
				<button 
					on:click={handleExport}
					class="px-4 py-2 bg-white/5 hover:bg-white/10 text-gray-300 rounded-xl transition-all duration-300 hover:scale-105 flex items-center space-x-2"
				>
					<Download class="w-4 h-4" />
					<span>导出</span>
				</button>
				<button 
					on:click={handleImport}
					class="btn-primary px-4 py-2 rounded-xl flex items-center space-x-2 hover:scale-105 transition-all duration-300"
				>
					<span>导入</span>
				</button>
			</div>
		</div>
	</header>

	<!-- 设置内容 -->
	<div class="flex-1 overflow-hidden">
		<div class="h-full overflow-y-auto space-y-6 pr-2">
			{#each settingSections as section, sectionIndex}
				<div class="setting-section glass rounded-2xl p-6">
					<div class="flex items-center space-x-3 mb-6">
						<div class="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center">
							<svelte:component this={section.icon} class="w-5 h-5 text-white" />
						</div>
						<h2 class="text-xl font-semibold text-white">{section.title}</h2>
					</div>

					<div class="space-y-4">
						{#each section.items as item}
							<div class="flex items-center justify-between p-4 bg-white/5 rounded-xl hover:bg-white/10 transition-all duration-300">
								<div class="flex-1">
									<label class="text-white font-medium">{item.label}</label>
								</div>

								<div class="flex-shrink-0">
									{#if item.type === 'toggle'}
										<button
											on:click={() => handleToggle(item.key, !item.value)}
											class="relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 {item.value ? 'bg-orange-500' : 'bg-gray-600'}"
										>
											<span class="inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 {item.value ? 'translate-x-6' : 'translate-x-1'}"></span>
										</button>
									{:else if item.type === 'input'}
										<input
											type="text"
											value={item.value}
											class="w-64 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-orange-500/50 text-sm"
										/>
									{:else if item.type === 'textarea'}
										<textarea
											value={String(item.value || '')}
											rows="2"
											class="w-64 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-orange-500/50 text-sm resize-none"
										></textarea>
									{:else if item.type === 'select'}
										<select 
											value={item.value}
											class="w-48 px-3 py-2 bg-white/5 border border-white/10 rounded-lg text-white focus:outline-none focus:border-orange-500/50 text-sm"
										>
											{#each (item as any).options || [] as option}
												<option value={option.value} class="bg-gray-800">
													{option.label}
												</option>
											{/each}
										</select>
									{:else if item.type === 'button'}
										<button
											on:click={handleBackup}
											class="px-4 py-2 btn-primary rounded-lg text-sm hover:scale-105 transition-all duration-300"
										>
											立即备份
										</button>
									{/if}
								</div>
							</div>
						{/each}
					</div>
				</div>
			{/each}

			<!-- 危险区域 -->
			<div class="setting-section glass rounded-2xl p-6 border border-red-500/20">
				<div class="flex items-center space-x-3 mb-6">
					<div class="w-8 h-8 rounded-lg bg-gradient-to-br from-red-400 to-red-600 flex items-center justify-center">
						<Shield class="w-5 h-5 text-white" />
					</div>
					<h2 class="text-xl font-semibold text-red-400">危险区域</h2>
				</div>

				<div class="space-y-4">
					<div class="flex items-center justify-between p-4 bg-red-500/10 rounded-xl border border-red-500/20">
						<div>
							<h3 class="text-white font-medium">清除所有数据</h3>
							<p class="text-gray-400 text-sm mt-1">这将删除所有知识库、菜谱和对话记录</p>
						</div>
						<button class="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-all duration-300 hover:scale-105">
							清除数据
						</button>
					</div>

					<div class="flex items-center justify-between p-4 bg-red-500/10 rounded-xl border border-red-500/20">
						<div>
							<h3 class="text-white font-medium">重置设置</h3>
							<p class="text-gray-400 text-sm mt-1">将所有设置恢复到默认状态</p>
						</div>
						<button class="px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-400 rounded-lg transition-all duration-300 hover:scale-105">
							重置设置
						</button>
					</div>
				</div>
			</div>

			<!-- 关于信息 -->
			<div class="setting-section glass rounded-2xl p-6">
				<h2 class="text-xl font-semibold text-white mb-4">关于</h2>
				<div class="space-y-3 text-sm text-gray-400">
					<div class="flex justify-between">
						<span>版本</span>
						<span class="text-white">v1.0.0</span>
					</div>
					<div class="flex justify-between">
						<span>构建日期</span>
						<span class="text-white">2024-01-20</span>
					</div>
					<div class="flex justify-between">
						<span>技术栈</span>
						<span class="text-white">SvelteKit + Tailwind CSS</span>
					</div>
					<div class="flex justify-between">
						<span>开源许可</span>
						<span class="text-white">MIT License</span>
					</div>
				</div>
			</div>
		</div>
	</div>
</div> 