<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';
	import { authStore, auth } from '$lib/stores/auth';
	import Sidebar from '$lib/components/Sidebar.svelte';
	import { animate, stagger } from 'animejs';

	let isLoaded = false;
	let sidebarOpen = true;

	// 不需要认证的页面路径
	const publicPaths = ['/auth/login', '/auth/register'];
	
	// 检查当前页面是否需要认证
	$: isPublicPage = publicPaths.includes($page.url.pathname);

	// 认证状态检查
	$: {
		if (isLoaded && !$authStore.isAuthenticated && !isPublicPage) {
			goto('/auth/login');
		}
	}

	onMount(async () => {
		// 尝试从localStorage恢复认证状态
		await auth.getCurrentUser();

		// 页面加载动画
		if ($authStore.isAuthenticated || isPublicPage) {
			animate('.main-container', {
				opacity: [0, 1],
				translateY: [50, 0],
				duration: 800,
				easing: 'easeOutExpo'
			});

			if (!isPublicPage) {
				animate('.sidebar', {
					opacity: [0, 1],
					translateX: [-100, 0],
					duration: 600,
					delay: 200,
					easing: 'easeOutExpo'
				});
			}
		}

		isLoaded = true;
	});

	function toggleSidebar() {
		sidebarOpen = !sidebarOpen;
	}
</script>

{#if isPublicPage}
	<!-- 认证页面不需要侧边栏 -->
	<main class="main-container">
		<slot />
	</main>
{:else if $authStore.isAuthenticated}
	<!-- 已认证用户显示完整布局 -->
	<div class="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900" data-theme="dark">
		<!-- 背景装饰 -->
		<div class="fixed inset-0 overflow-hidden pointer-events-none">
			<div class="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 floating"></div>
			<div class="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 floating" style="animation-delay: 1s;"></div>
			<div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 floating" style="animation-delay: 2s;"></div>
		</div>

		<div class="flex h-screen relative z-10">
			<!-- 侧边栏 -->
			<div class="sidebar {sidebarOpen ? 'w-64' : 'w-16'} transition-all duration-300 ease-in-out">
				<Sidebar bind:open={sidebarOpen} {toggleSidebar} />
			</div>

			<!-- 主内容区域 -->
			<main class="main-container flex-1 overflow-hidden">
				<div class="h-full p-6">
					<slot />
				</div>
			</main>
		</div>
	</div>
{:else}
	<!-- 加载中状态 -->
	<div class="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
		<div class="flex items-center space-x-3">
			<div class="w-8 h-8 border-2 border-orange-400 border-t-transparent rounded-full animate-spin"></div>
			<span class="text-white text-lg">加载中...</span>
		</div>
	</div>
{/if}

<style>
	:global(body) {
		margin: 0;
		padding: 0;
	}
</style>
