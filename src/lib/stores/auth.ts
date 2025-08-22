import { writable } from 'svelte/store';
import { browser } from '$app/environment';
import type { ApiResponse } from '$lib/schemas';

export interface User {
	id: string;
	email: string;
	name: string;
	avatarUrl?: string;
	bio?: string;
	level: string;
	points: number;
	createdAt: string;
}

interface AuthState {
	user: User | null;
	token: string | null;
	isLoading: boolean;
	isAuthenticated: boolean;
}

const initialState: AuthState = {
	user: null,
	token: null,
	isLoading: false,
	isAuthenticated: false
};

// 从localStorage获取初始状态
function getInitialState(): AuthState {
	if (!browser) return initialState;
	
	try {
		const token = localStorage.getItem('auth_token');
		const userStr = localStorage.getItem('auth_user');
		
		if (token && userStr) {
			const user = JSON.parse(userStr);
			return {
				user,
				token,
				isLoading: false,
				isAuthenticated: true
			};
		}
	} catch (error) {
		console.error('Failed to load auth state from localStorage:', error);
	}
	
	return initialState;
}

export const authStore = writable<AuthState>(getInitialState());

// 认证相关操作
export const auth = {
	// 登录
	async login(email: string, password: string): Promise<{ success: boolean; error?: string }> {
		authStore.update(state => ({ ...state, isLoading: true }));

		try {
			const response = await fetch('/api/auth/login', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({ email, password })
			});

			const data: ApiResponse = await response.json();

			if (data.success && data.data) {
				const { user, token } = data.data;
				
				// 保存到localStorage
				if (browser) {
					localStorage.setItem('auth_token', token);
					localStorage.setItem('auth_user', JSON.stringify(user));
				}

				// 更新store
				authStore.set({
					user,
					token,
					isLoading: false,
					isAuthenticated: true
				});

				return { success: true };
			} else {
				authStore.update(state => ({ ...state, isLoading: false }));
				return { success: false, error: data.error || '登录失败' };
			}
		} catch (error) {
			authStore.update(state => ({ ...state, isLoading: false }));
			return { success: false, error: '网络错误，请稍后重试' };
		}
	},

	// 注册
	async register(email: string, name: string, password: string): Promise<{ success: boolean; error?: string }> {
		authStore.update(state => ({ ...state, isLoading: true }));

		try {
			const response = await fetch('/api/auth/register', {
				method: 'POST',
				headers: {
					'Content-Type': 'application/json',
				},
				body: JSON.stringify({ email, name, password })
			});

			const data: ApiResponse = await response.json();

			if (data.success && data.data) {
				const { user, token } = data.data;
				
				// 保存到localStorage
				if (browser) {
					localStorage.setItem('auth_token', token);
					localStorage.setItem('auth_user', JSON.stringify(user));
				}

				// 更新store
				authStore.set({
					user,
					token,
					isLoading: false,
					isAuthenticated: true
				});

				return { success: true };
			} else {
				authStore.update(state => ({ ...state, isLoading: false }));
				return { success: false, error: data.error || '注册失败' };
			}
		} catch (error) {
			authStore.update(state => ({ ...state, isLoading: false }));
			return { success: false, error: '网络错误，请稍后重试' };
		}
	},

	// 登出
	logout() {
		if (browser) {
			localStorage.removeItem('auth_token');
			localStorage.removeItem('auth_user');
		}
		
		authStore.set(initialState);
	},

	// 获取当前用户信息
	async getCurrentUser(): Promise<void> {
		const state = getInitialState();
		if (!state.token) return;

		try {
			const response = await fetch('/api/auth/me', {
				headers: {
					'Authorization': `Bearer ${state.token}`
				}
			});

			const data: ApiResponse = await response.json();

			if (data.success && data.data) {
				authStore.update(currentState => ({
					...currentState,
					user: data.data,
					isAuthenticated: true
				}));
			} else {
				// Token 无效，清除认证状态
				auth.logout();
			}
		} catch (error) {
			console.error('Failed to get current user:', error);
			auth.logout();
		}
	}
}; 