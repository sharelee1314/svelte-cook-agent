<script lang="ts">
	import { onMount } from 'svelte';
	import { goto } from '$app/navigation';
	import { ChefHat, Mail, Lock, Eye, EyeOff, User, ArrowRight } from 'lucide-svelte';
	import { animate } from 'animejs';
	import { auth, authStore } from '$lib/stores/auth';

	let email = '';
	let name = '';
	let password = '';
	let confirmPassword = '';
	let showPassword = false;
	let showConfirmPassword = false;
	let errorMessage = '';
	let isLoading = false;

	// 检查是否已登录
	$: if ($authStore.isAuthenticated) {
		goto('/');
	}

	onMount(() => {
		// 页面加载动画
		animate('.register-container', {
			opacity: [0, 1],
			translateY: [50, 0],
			duration: 800,
			easing: 'easeOutExpo'
		});

		animate('.register-form', {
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
		if (!email || !name || !password || !confirmPassword) {
			errorMessage = '请填写所有字段';
			return;
		}

		if (password !== confirmPassword) {
			errorMessage = '两次输入的密码不一致';
			return;
		}

		if (password.length < 6) {
			errorMessage = '密码至少需要6个字符';
			return;
		}

		errorMessage = '';
		isLoading = true;

		const result = await auth.register(email, name, password);
		
		if (result.success) {
			goto('/');
		} else {
			errorMessage = result.error || '注册失败';
			isLoading = false;
		}
	}

	function togglePasswordVisibility() {
		showPassword = !showPassword;
	}

	function toggleConfirmPasswordVisibility() {
		showConfirmPassword = !showConfirmPassword;
	}

	function handleKeyPress(event: KeyboardEvent) {
		if (event.key === 'Enter') {
			handleSubmit();
		}
	}
</script>

<svelte:head>
	<title>注册 - 厨艺AI助手</title>
</svelte:head>

<div class="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
	<!-- 背景装饰 -->
	<div class="fixed inset-0 overflow-hidden pointer-events-none">
		<div class="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 floating"></div>
		<div class="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 floating" style="animation-delay: 1s;"></div>
		<div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 floating" style="animation-delay: 2s;"></div>
	</div>

	<div class="register-container w-full max-w-md relative z-10">
		<!-- Logo和标题 -->
		<div class="text-center mb-8">
			<div class="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center pulse-glow">
				<ChefHat class="w-10 h-10 text-white" />
			</div>
			<h1 class="text-3xl font-bold gradient-text mb-2">加入我们</h1>
			<p class="text-gray-400">创建你的厨艺AI助手账户</p>
		</div>

		<!-- 注册表单 -->
		<form class="register-form glass rounded-2xl p-8" on:submit|preventDefault={handleSubmit}>
			<!-- 姓名输入 -->
			<div class="form-field mb-6">
				<label for="name" class="block text-sm font-medium text-gray-300 mb-2">
					姓名
				</label>
				<div class="relative">
					<div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
						<User class="w-5 h-5 text-gray-400" />
					</div>
					<input
						id="name"
						type="text"
						bind:value={name}
						on:keypress={handleKeyPress}
						placeholder="请输入姓名"
						class="w-full pl-10 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-orange-500/50 focus:bg-white/10 transition-all duration-300"
						required
					/>
				</div>
			</div>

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
						placeholder="请输入密码（至少6位）"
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

			<!-- 确认密码输入 -->
			<div class="form-field mb-6">
				<label for="confirmPassword" class="block text-sm font-medium text-gray-300 mb-2">
					确认密码
				</label>
				<div class="relative">
					<div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
						<Lock class="w-5 h-5 text-gray-400" />
					</div>
					<input
						id="confirmPassword"
						type={showConfirmPassword ? 'text' : 'password'}
						bind:value={confirmPassword}
						on:keypress={handleKeyPress}
						placeholder="请再次输入密码"
						class="w-full pl-10 pr-12 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-orange-500/50 focus:bg-white/10 transition-all duration-300"
						required
					/>
					<button
						type="button"
						on:click={toggleConfirmPasswordVisibility}
						class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white transition-colors duration-300"
					>
						{#if showConfirmPassword}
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

			<!-- 注册按钮 -->
			<div class="form-field mb-6">
				<button
					type="submit"
					disabled={isLoading}
					class="w-full btn-primary py-3 rounded-xl font-medium transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center space-x-2"
				>
					{#if isLoading}
						<div class="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
						<span>注册中...</span>
					{:else}
						<span>立即注册</span>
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

			<!-- 登录链接 -->
			<div class="form-field text-center">
				<p class="text-gray-400 text-sm">
					已有账户？
					<a href="/auth/login" class="text-orange-400 hover:text-orange-300 transition-colors duration-300 font-medium">
						立即登录
					</a>
				</p>
			</div>
		</form>

		<!-- 服务条款 -->
		<div class="mt-6 p-4 glass rounded-xl">
			<p class="text-xs text-gray-400 text-center">
				注册即表示您同意我们的
				<a href="#" class="text-orange-400 hover:text-orange-300 transition-colors duration-300">服务条款</a>
				和
				<a href="#" class="text-orange-400 hover:text-orange-300 transition-colors duration-300">隐私政策</a>
			</p>
		</div>
	</div>
</div>

<style>
	.register-container {
		opacity: 0;
	}

	.register-form {
		opacity: 0;
	}

	.form-field {
		opacity: 0;
	}
</style> 