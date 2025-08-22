
<script lang="ts">
	import { onMount } from 'svelte';
	import { Send, Mic, Paperclip, Sparkles, Bot, User } from 'lucide-svelte';
	import { animate, stagger } from 'animejs';

	let messages = [
		{
			id: 1,
			role: 'assistant',
			content: '你好！我是你的专属厨艺助手。我可以帮你解答烹饪问题、推荐菜谱、分析食材搭配。今天想做什么美食呢？',
			timestamp: new Date()
		}
	];

	let inputMessage = '';
	let isTyping = false;
	let chatContainer: HTMLElement;

	onMount(() => {
		// 初始动画
		animate('.chat-header', {
			opacity: [0, 1],
			translateY: [-20, 0],
			duration: 600,
			easing: 'easeOutExpo'
		});

		animate('.message-item', {
			opacity: [0, 1],
			translateY: [30, 0],
			duration: 800,
			delay: stagger(200),
			easing: 'easeOutExpo'
		});

		animate('.chat-input-container', {
			opacity: [0, 1],
			translateY: [20, 0],
			duration: 600,
			delay: 400,
			easing: 'easeOutExpo'
		});
	});

	function sendMessage() {
		if (!inputMessage.trim()) return;

		// 添加用户消息
		const userMessage = {
			id: messages.length + 1,
			role: 'user',
			content: inputMessage,
			timestamp: new Date()
		};

		messages = [...messages, userMessage];
		inputMessage = '';
		isTyping = true;

		// 滚动到底部
		setTimeout(() => {
			chatContainer?.scrollTo({
				top: chatContainer.scrollHeight,
				behavior: 'smooth'
			});
		}, 100);

		// 模拟AI回复
		setTimeout(() => {
			const aiMessage = {
				id: messages.length + 1,
				role: 'assistant',
				content: '这是一个很好的问题！让我为你详细解答...',
				timestamp: new Date()
			};
			messages = [...messages, aiMessage];
			isTyping = false;

			setTimeout(() => {
				chatContainer?.scrollTo({
					top: chatContainer.scrollHeight,
					behavior: 'smooth'
				});
			}, 100);
		}, 2000);
	}

	function handleKeyPress(event: KeyboardEvent) {
		if (event.key === 'Enter' && !event.shiftKey) {
			event.preventDefault();
			sendMessage();
		}
	}
</script>

<div class="h-full flex flex-col">
	<!-- 聊天头部 -->
	<header class="chat-header glass rounded-2xl p-6 mb-6">
		<div class="flex items-center justify-between">
			<div class="flex items-center space-x-4">
				<div class="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center pulse-glow">
					<Bot class="w-7 h-7 text-white" />
				</div>
				<div>
					<h1 class="text-2xl font-bold gradient-text">AI 厨艺助手</h1>
					<p class="text-gray-400 text-sm">智能烹饪顾问 • 在线</p>
				</div>
			</div>
			<div class="flex items-center space-x-2">
				<div class="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
				<span class="text-sm text-gray-400">实时连接</span>
			</div>
		</div>
	</header>

	<!-- 聊天消息区域 -->
	<div class="flex-1 glass rounded-2xl p-6 mb-6 overflow-hidden">
		<div 
			bind:this={chatContainer}
			class="h-full overflow-y-auto pr-4 space-y-6 custom-scrollbar"
		>
			{#each messages as message (message.id)}
				<div class="message-item flex items-start space-x-4 {message.role === 'user' ? 'flex-row-reverse space-x-reverse' : ''}">
					<!-- 头像 -->
					<div class="flex-shrink-0">
						{#if message.role === 'assistant'}
							<div class="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
								<Bot class="w-5 h-5 text-white" />
							</div>
						{:else}
							<div class="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-400 to-pink-500 flex items-center justify-center">
								<User class="w-5 h-5 text-white" />
							</div>
						{/if}
					</div>

					<!-- 消息内容 -->
					<div class="flex-1 max-w-2xl">
						<div class="flex items-center space-x-2 mb-2 {message.role === 'user' ? 'justify-end' : ''}">
							<span class="text-sm font-medium text-gray-300">
								{message.role === 'assistant' ? 'AI助手' : '你'}
							</span>
							<span class="text-xs text-gray-500">
								{message.timestamp.toLocaleTimeString()}
							</span>
						</div>
						<div class="glass p-4 rounded-2xl {message.role === 'user' ? 'bg-gradient-to-r from-orange-500/10 to-pink-500/10 border-orange-500/20' : 'bg-white/5'}">
							<p class="text-gray-100 leading-relaxed">{message.content}</p>
						</div>
					</div>
				</div>
			{/each}

			<!-- 正在输入指示器 -->
			{#if isTyping}
				<div class="message-item flex items-start space-x-4">
					<div class="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400 to-purple-500 flex items-center justify-center">
						<Bot class="w-5 h-5 text-white" />
					</div>
					<div class="glass p-4 rounded-2xl bg-white/5">
						<div class="flex items-center space-x-2">
							<div class="flex space-x-1">
								<div class="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
								<div class="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style="animation-delay: 0.1s;"></div>
								<div class="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style="animation-delay: 0.2s;"></div>
							</div>
							<span class="text-sm text-gray-400">正在思考中...</span>
						</div>
					</div>
				</div>
			{/if}
		</div>
	</div>

	<!-- 输入区域 -->
	<div class="chat-input-container glass rounded-2xl p-4">
		<div class="flex items-end space-x-4">
			<!-- 附件按钮 -->
			<button class="flex-shrink-0 w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all duration-300 hover:scale-105">
				<Paperclip class="w-5 h-5 text-gray-400" />
			</button>

			<!-- 输入框 -->
			<div class="flex-1 relative">
				<textarea
					bind:value={inputMessage}
					on:keydown={handleKeyPress}
					placeholder="输入你的烹饪问题..."
					class="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-400 resize-none focus:outline-none focus:border-orange-500/50 focus:bg-white/10 transition-all duration-300"
					rows="1"
					style="min-height: 44px; max-height: 120px;"
				></textarea>
			</div>

			<!-- 语音按钮 -->
			<button class="flex-shrink-0 w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 flex items-center justify-center transition-all duration-300 hover:scale-105">
				<Mic class="w-5 h-5 text-gray-400" />
			</button>

			<!-- 发送按钮 -->
			<button 
				on:click={sendMessage}
				disabled={!inputMessage.trim()}
				class="flex-shrink-0 w-10 h-10 rounded-xl btn-primary flex items-center justify-center transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
			>
				<Send class="w-5 h-5 text-white" />
			</button>
		</div>

		<!-- 快捷建议 -->
		<div class="flex flex-wrap gap-2 mt-4">
			{#each ['推荐一道简单的家常菜', '如何做红烧肉？', '素食菜谱推荐', '烘焙入门教程'] as suggestion}
				<button 
					on:click={() => inputMessage = suggestion}
					class="px-3 py-1 text-sm bg-white/5 hover:bg-white/10 rounded-lg text-gray-300 hover:text-white transition-all duration-300"
				>
					{suggestion}
				</button>
			{/each}
		</div>
	</div>
</div>

<style>
	.custom-scrollbar::-webkit-scrollbar {
		width: 6px;
	}
	
	.custom-scrollbar::-webkit-scrollbar-track {
		background: rgba(255, 255, 255, 0.05);
		border-radius: 3px;
	}
	
	.custom-scrollbar::-webkit-scrollbar-thumb {
		background: rgba(255, 255, 255, 0.2);
		border-radius: 3px;
	}
	
	.custom-scrollbar::-webkit-scrollbar-thumb:hover {
		background: rgba(255, 255, 255, 0.3);
	}

	textarea {
		field-sizing: content;
	}
</style>