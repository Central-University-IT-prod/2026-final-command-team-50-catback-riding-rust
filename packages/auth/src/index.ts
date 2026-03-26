import type { SessionData } from './types';

export type { AuthError, AuthResponse, Session, SessionData, User } from './types';

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:8000';

/**
 * Получить сессию на сервере (SSR / Server Components / Server Actions).
 * Передаёт cookies из входящего запроса на бэкенд.
 */
export async function getSession(headers: Headers): Promise<SessionData | null> {
	try {
		const cookie = headers.get('cookie');
		const res = await fetch(`${API_BASE_URL}/api/auth/session/`, {
			headers: cookie ? { cookie } : {},
			cache: 'no-store',
		});

		if (!res.ok) return null;

		const data: SessionData = await res.json();
		return data;
	} catch {
		return null;
	}
}
