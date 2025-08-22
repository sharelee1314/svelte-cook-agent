<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { ChefHat, Mail, Lock, Eye, EyeOff, Sparkles, ArrowRight } from 'lucide-svelte';
	import { animate } from 'animejs';
	import { auth, authStore } from '$lib/stores/auth';

	let email = '';
	let password = '';
	let showPassword = false;
	let errorMessage = '';
	let isLoading = false;

	// 检查是否已登录
	$: if ($authStore.isAuthenticated) {
		goto('/');
	}

	onMount(() => {
		// 页面加载动画
		animate('.login-container', {
			opacity: [0, 1],
			translateY: [50, 0],
			duration: 800,
			easing: 'easeOutExpo'
		});

		animate('.login-form', {
			opacity: [0, 1],
			scale: [0.9, 1],
			duration: 600,
			delay: 200,
			easing: 'easeOutExpo'
		});

		animate('.form-field', {
			opacity: [0, 1],
			translateY: [30, 0],
			duration: 600,
			delay: (el, i) => 400 + i * 100,
			easing: 'easeOutExpo'
		});
	});

	async function handleSubmit() {
		if (!email || !password) {
			errorMessage = '请填写所有字段';
			return;
		}

		errorMessage = '';
		isLoading = true;

		const result = await auth.login(email, password);
		
		if (result.success) {
			goto('/');
		} else {
			errorMessage = result.error || '登录失败';
			isLoading = false;
		}
	}

	function togglePasswordVisibility() {
		showPassword = !showPassword;
	}

	function handleKeyPress(event: KeyboardEvent) {
		if (event.key === 'Enter') {
			handleSubmit();
		}
	}
</script>

<svelte:head>
	<title>登录 - 厨艺AI助手</title>
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
	<!-- 背景装饰 -->
	<div class="fixed inset-0 overflow-hidden pointer-events-none">
		<div class="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 floating"></div>
		<div class="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 floating" style="animation-delay: 1s;"></div>
		<div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 floating" style="animation-delay: 2s;"></div>
	</div>

	<div class="login-container w-full max-w-md relative z-10">
		<!-- Logo和标题 -->
		<div class="text-center mb-8">
			<div class="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center pulse-glow">
				<ChefHat class="w-10 h-10 text-white" />
			</div>
			<h1 class="text-3xl font-bold gradient-text mb-2">欢迎回来</h1>
			<p class="text-gray-400">登录到你的厨艺AI助手</p>
		</div>

		<!-- 登录表单 -->
		<form class="login-form glass rounded-2xl p-8" on:submit|preventDefault={handleSubmit}>
			<!-- 邮箱输入 -->
			<div class="form-field mb-6">
				<label for="email" class="block text-sm font-medium text-gray-300 mb-2">
					邮箱地址
				</label>
				<div class="relative">
					<div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
						<Mail class="w-5 h-5 text-gray-400" />
					</div>
					<input
						id="email"
						type="email"
						bind:value={email}
						on:keypress={handleKeyPress}
						placeholder="请输入邮箱地址"
						class="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-orange-500/50 focus:bg-white/10 transition-all duration-300"
						required
					/>
				</div>
			</div>

			<!-- 密码输入 -->
			<div class="form-field mb-6">
				<label for="password" class="block text-sm font-medium text-gray-300 mb-2">
					密码
				</label>
				<div class="relative">
					<div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
						<Lock class="w-5 h-5 text-gray-400" />
					</div>
					<input
						id="password"
						type={showPassword ? 'text' : 'password'}
						bind:value={password}
						on:keypress={handleKeyPress}
						placeholder="请输入密码"
						class="w-full pl-10 pr-12 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-orange-500/50 focus:bg-white/10 transition-all duration-300"
						required
					/>
					<button
						type="button"
						on:click={togglePasswordVisibility}
						class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white transition-colors duration-300"
					>
						{#if showPassword}
							<EyeOff class="w-5 h-5" />
						{:else}
							<Eye class="w-5 h-5" />
						{/if}
					</button>
				</div>
			</div>

			<!-- 错误消息 -->
			{#if errorMessage}
				<div class="form-field mb-6 p-3 bg-red-500/20 border border-red-500/30 rounded-xl">
					<p class="text-red-400 text-sm">{errorMessage}</p>
				</div>
			{/if}

			<!-- 登录按钮 -->
			<div class="form-field mb-6">
				<button
					type="submit"
					disabled={isLoading}
					class="w-full btn-primary py-3 rounded-xl font-medium transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center space-x-2"
				>
					{#if isLoading}
						<div class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
						<span>登录中...</span>
					{:else}
						<span>立即登录</span>
						<ArrowRight class="w-5 h-5" />
					{/if}
				</button>
			</div>

			<!-- 分割线 -->
			<div class="form-field flex items-center mb-6">
				<div class="flex-1 h-px bg-white/10"></div>
				<span class="px-4 text-sm text-gray-400">或</span>
				<div class="flex-1 h-px bg-white/10"></div>
			</div>

			<!-- 注册链接 -->
			<div class="form-field text-center">
				<p class="text-gray-400 text-sm">
					还没有账户？
					<a href="/auth/register" class="text-orange-400 hover:text-orange-300 transition-colors duration-300 font-medium">
						立即注册
					</a>
				</p>
			</div>
		</form>

		<!-- 测试账户提示 -->
		<div class="mt-6 p-4 glass rounded-xl">
			<div class="flex items-center space-x-2 mb-2">
				<Sparkles class="w-4 h-4 text-orange-400" />
				<span class="text-sm font-medium text-orange-400">测试账户</span>
			</div>
			<div class="text-sm text-gray-300 space-y-1">
				<p>邮箱: chef@example.com</p>
				<p>密码: 123456</p>
			</div>
		</div>
	</div>
</div>

<style>
	.login-container {
		opacity: 0;
	}

	.login-form {
		opacity: 0;
	}

	.form-field {
		opacity: 0;
	}
</style> 