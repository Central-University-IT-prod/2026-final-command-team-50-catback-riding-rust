'use server';

import { getSession as getSessionFromAuth } from '@tealdeer/auth';
import { headers } from 'next/headers';

export default async function getSession() {
	const session = await getSessionFromAuth(await headers());
	return session;
}
