'use server';

import { headers } from 'next/headers';

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:8000';

export async function updateUserNameAction(formData: FormData) {
	try {
		const name = formData.get('name') as string;

		if (!name || name.trim().length === 0) {
			return { success: false, error: 'Имя не может быть пустым' };
		}

		if (name.trim().length > 100) {
			return { success: false, error: 'Имя слишком длинное (максимум 100 символов)' };
		}

		const reqHeaders = await headers();
		const cookie = reqHeaders.get('cookie');

		const res = await fetch(`${API_BASE_URL}/api/user/name`, {
			method: 'PATCH',
			headers: {
				'Content-Type': 'application/json',
				...(cookie ? { cookie } : {}),
			},
			body: JSON.stringify({ name: name.trim() }),
		});

		if (!res.ok) {
			const body = await res.json().catch(() => ({}));
			return { success: false, error: body.error || 'Ошибка обновления имени' };
		}

		return { success: true, name: name.trim() };
	} catch (error) {
		console.error('Ошибка обновления имени:', error);
		return { success: false, error: 'Ошибка сервера при обновлении имени' };
	}
}
