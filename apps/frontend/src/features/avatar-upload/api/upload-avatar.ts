'use server';

import { headers } from 'next/headers';

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:8000';

export async function uploadAvatarAction(formData: FormData) {
	try {
		const reqHeaders = await headers();
		const cookie = reqHeaders.get('cookie');

		const res = await fetch(`${API_BASE_URL}/api/user/avatar`, {
			method: 'POST',
			headers: cookie ? { cookie } : {},
			body: formData,
		});

		if (!res.ok) {
			const body = await res.json().catch(() => ({}));
			return { success: false, error: body.error || 'Ошибка загрузки аватара' };
		}

		const data = await res.json();
		return { success: true, imageUrl: data.imageUrl };
	} catch (error) {
		console.error('Ошибка загрузки аватара:', error);
		return { success: false, error: 'Ошибка сервера при загрузке файла' };
	}
}
