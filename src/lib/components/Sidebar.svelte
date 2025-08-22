<script lang="ts">
	import { page } from '$app/stores';
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { 
		MessageCircle, 
		BookOpen, 
		ChefHat, 
		Settings, 
		User, 
		Menu,
		Sparkles,
		Database,
		LogOut
	} from 'lucide-svelte';
	import { animate, stagger } from 'animejs';
	import { authStore, auth } from '$lib/stores/auth';

	export let open = true;
	export let toggleSidebar: () => void;

	const menuItems = [
		{ icon: MessageCircle, label: '智能对话', href: '/', active: true },
		{ icon: Database, label: '知识库', href: '/knowledge' },
		{ icon: ChefHat, label: '菜谱库', href: '/recipes' },
		{ icon: BookOpen, label: '学习中心', href: '/learn' },
		{ icon: User, label: '个人中心', href: '/profile' },
		{ icon: Settings, label: '设置', href: '/settings' }
	];

	let menuElements: HTMLElement[] = [];

	onMount(() => {
		// 菜单项动画
		menuElements.forEach((el, index) => {
			if (el) {
				animate(el, {
					opacity: [0, 1],
					translateX: [-30, 0],
					duration: 400,
					delay: index * 100,
					easing: 'easeOutExpo'
				});
			}
		});
	});

	function isActive(href: string) {
		return $page.url.pathname === href;
	}

	function handleLogout() {
		auth.logout();
		goto('/auth/login');
	}
</script>

<aside class="h-full glass rounded-r-2xl flex flex-col">
	<!-- Logo区域 -->
	<div class="p-6 border-b border-white/10">
		<div class="flex items-center space-x-3">
			<div class="w-10 h-10 rounded-lg bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center pulse-glow">
				<Sparkles class="w-6 h-6 text-white" />
			</div>
			{#if open}
				<div class="transition-all duration-300">
					<h1 class="text-xl font-bold gradient-text">厨艺助手</h1>
					<p class="text-xs text-gray-400">AI Cooking Assistant</p>
				</div>
			{/if}
		</div>
	</div>

	<!-- 导航菜单 -->
	<nav class="flex-1 p-4">
		<ul class="space-y-2">
			{#each menuItems as item, index}
				<li bind:this={menuElements[index]}>
					<a 
						href={item.href}
						class="flex items-center space-x-3 p-3 rounded-xl transition-all duration-300 group
							{isActive(item.href) 
								? 'bg-gradient-to-r from-orange-500/20 to-pink-500/20 text-orange-400 border border-orange-500/30' 
								: 'text-gray-300 hover:text-white hover:bg-white/5'
							}"
					>
						<div class="relative">
							<svelte:component 
								this={item.icon} 
								class="w-5 h-5 transition-all duration-300 {isActive(item.href) ? 'text-orange-400' : 'group-hover:text-white'}"
							/>
							{#if isActive(item.href)}
								<div class="absolute -inset-1 bg-orange-400/20 rounded-full animate-ping"></div>
							{/if}
						</div>
						{#if open}
							<span class="font-medium transition-all duration-300">{item.label}</span>
						{/if}
					</a>
				</li>
			{/each}
		</ul>
	</nav>

	<!-- 底部用户信息 -->
	<div class="p-4 border-t border-white/10 space-y-3">
		{#if open}
			<!-- 用户信息卡片 -->
			<div class="flex items-center space-x-3 p-3 rounded-xl bg-white/5">
				<div class="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center flex-shrink-0">
					<User class="w-4 h-4 text-white" />
				</div>
				<div class="flex-1 min-w-0">
					<p class="text-sm font-medium text-white truncate">
						{$authStore.user?.name || '用户'}
					</p>
					<p class="text-xs text-gray-400 truncate">
						{$authStore.user?.email || ''}
					</p>
				</div>
			</div>
			
			<!-- 登出按钮 -->
			<button 
				on:click={handleLogout}
				class="w-full flex items-center space-x-3 p-3 rounded-xl text-gray-300 hover:text-red-400 hover:bg-red-500/10 transition-all duration-300 group"
			>
				<LogOut class="w-5 h-5 group-hover:text-red-400" />
				<span class="font-medium">退出登录</span>
			</button>
		{:else}
			<!-- 紧凑模式的用户头像 -->
			<div class="flex flex-col items-center space-y-2">
				<div class="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
					<User class="w-4 h-4 text-white" />
				</div>
				<button 
					on:click={handleLogout}
					class="p-2 rounded-lg text-gray-300 hover:text-red-400 hover:bg-red-500/10 transition-all duration-300"
					title="退出登录"
				>
					<LogOut class="w-4 h-4" />
				</button>
			</div>
		{/if}
	</div>

	<!-- 折叠按钮 -->
	<button 
		on:click={toggleSidebar}
		class="absolute -right-3 top-6 w-6 h-6 bg-gradient-to-r from-orange-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg hover:shadow-xl transition-all duration-300 pulse-glow"
	>
		<Menu class="w-3 h-3 text-white transform transition-transform duration-300 {open ? 'rotate-180' : ''}" />
	</button>
</aside>

<style>
	aside {
		backdrop-filter: blur(20px);
	}
</style> 