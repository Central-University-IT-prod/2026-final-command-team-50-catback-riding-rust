import type { AuthResponse, SessionData } from './types';

export type { AuthError, AuthResponse, Session, SessionData, User } from './types';

async function request<T>(path: string, options?: RequestInit): Promise<AuthResponse<T>> {
	try {
		const res = await fetch(path, {
			credentials: 'include',
			headers: { 'Content-Type': 'application/json', ...options?.headers },
			...options,
		});

		if (!res.ok) {
			const body = await res.json().catch(() => ({}));
			return { error: { message: body.message || 'Ошибка запроса', code: body.code } };
		}

		const data = await res.json().catch(() => undefined);
		return { data: data as T };
	} catch {
		return { error: { message: 'Ошибка сети' } };
	}
}

export const authClient = {
	signIn: {
		email: (params: { email: string; password: string }) =>
			request<SessionData>('/api/auth/sign-in/email/', {
				method: 'POST',
				body: JSON.stringify(params),
			}),

		social: (params: { provider: string; callbackURL: string }) => {
			const url = new URL('/api/auth/sign-in/social/', window.location.origin);
			url.searchParams.set('provider', params.provider);
			url.searchParams.set('callbackURL', params.callbackURL);
			window.location.href = url.toString();
		},
	},

	signUp: {
		email: (params: { email: string; password: string; name: string }) =>
			request<SessionData>('/api/auth/sign-up/email/', {
				method: 'POST',
				body: JSON.stringify(params),
			}),
	},

	signOut: () =>
		request<void>('/api/auth/sign-out/', {
			method: 'POST',
		}),

	getSession: () => request<SessionData>('/api/auth/session/'),
};
