// [path]: apps/frontend/src/app/[locale]/layout.tsx

import '@/app/styles/globals.css';

import { Toaster } from '@shadcn/sonner';
import { ThemeProvider } from '@shadcn/theme-provider';
import { Metadata } from 'next';
import { NextIntlClientProvider } from 'next-intl';
import { getMessages } from 'next-intl/server';

import Providers from '@/app/providers';
import { Footer } from '@/widgets/footer';
import { Header } from '@/widgets/header';

export const metadata: Metadata = {
	title: 'TealDeer',
	description: 'TealDeer Frontend Template',
	icons: '/favicon.ico',
};

export default async function RootLayout({
	children,
	params,
}: {
	children: React.ReactNode;
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	const messages = await getMessages();
	return (
		<html lang={locale} suppressHydrationWarning>
			<body className="antialiased flex flex-col min-h-screen">
				<NextIntlClientProvider messages={messages}>
					<ThemeProvider
						attribute="class"
						defaultTheme="system"
						enableSystem
						disableTransitionOnChange
					>
						<Providers>
							<Header />
							<main className="flex-1">{children}</main>
							<Toaster />
							<Footer />
						</Providers>
					</ThemeProvider>
				</NextIntlClientProvider>
			</body>
		</html>
	);
}
