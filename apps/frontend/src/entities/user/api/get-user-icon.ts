import { headers } from 'next/headers';

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:8000';

export default async function getUserIcon() {
	try {
		const reqHeaders = await headers();
		const cookie = reqHeaders.get('cookie');

		const res = await fetch(`${API_BASE_URL}/api/user/icon`, {
			headers: cookie ? { cookie } : {},
			cache: 'no-store',
		});

		if (!res.ok) return null;

		const data = await res.json();
		return data.image ?? null;
	} catch {
		return null;
	}
}
