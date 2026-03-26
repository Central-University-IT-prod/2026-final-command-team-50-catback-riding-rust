// [path]: apps/frontend/jest.setup.ts

import '@testing-library/jest-dom';
import 'whatwg-fetch';

import { TextDecoder, TextEncoder } from 'util';
Object.assign(global, { TextEncoder, TextDecoder });

jest.mock('next/headers', () => ({
	headers: jest.fn().mockResolvedValue(new Headers()),
	cookies: jest.fn().mockResolvedValue({
		get: jest.fn(),
		getAll: jest.fn(() => []),
		set: jest.fn(),
	}),
}));

jest.mock('next/navigation', () => ({
	useRouter: () => ({
		push: jest.fn(),
		replace: jest.fn(),
		prefetch: jest.fn(),
		back: jest.fn(),
	}),
	usePathname: () => '/',
	useSearchParams: () => new URLSearchParams(),
}));

jest.mock('next-intl', () => ({
	useLocale: () => 'en',
	useTranslations: () => (key: string) => key,
	NextIntlClientProvider: ({ children }: { children: React.ReactNode }) => children,
}));

jest.mock('next-intl/navigation', () => {
	const routerMock = {
		push: jest.fn(),
		replace: jest.fn(),
		prefetch: jest.fn(),
		back: jest.fn(),
	};
	const commonMocks = {
		useRouter: () => routerMock,
		usePathname: () => '/',
		Link: ({ children }: { children: React.ReactNode }) => children,
	};
	return {
		...commonMocks,
		createSharedPathnamesNavigation: () => commonMocks,
		createNavigation: () => commonMocks,
	};
});
