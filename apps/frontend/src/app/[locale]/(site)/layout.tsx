// [path]: apps/frontend/src/app/[locale]/(site)/layout.tsx

import getSession from '@/shared/api/get-session';
import { redirect } from '@/shared/config/navigation';

export default async function MainLayout({
	children,
	params,
}: Readonly<{
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
}>) {
	const session = await getSession();
	if (!session) {
		const { locale } = await params;
		redirect({ href: '/login', locale });
	}
	return <div>{children}</div>;
}
