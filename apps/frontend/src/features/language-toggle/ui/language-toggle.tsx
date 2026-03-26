// [path]: apps/frontend/src/features/language-toggle/ui/language-toggle.tsx

'use client';

import { Languages } from 'lucide-react';
import { useLocale } from 'next-intl';
import { useTransition } from 'react';

import { usePathname, useRouter } from '@/shared/config/navigation';

export function LanguageToggle() {
	const router = useRouter();
	const pathname = usePathname();
	const locale = useLocale();
	const [isPending, startTransition] = useTransition();

	const toggleLanguage = () => {
		const nextLocale = locale === 'ru' ? 'en' : 'ru';
		startTransition(() => {
			router.replace(pathname, { locale: nextLocale });
		});
	};

	const nextLang = locale === 'ru' ? 'EN' : 'RU';

	return (
		<button
			onClick={toggleLanguage}
			disabled={isPending}
			className="relative hover:bg-accent rounded-md p-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1 cursor-pointer"
			type="button"
			title={locale === 'ru' ? 'Switch to English' : 'Переключить на русский'}
		>
			<Languages className="h-[1.2rem] w-[1.2rem]" />
			<span className="text-sm font-semibold">{nextLang}</span>
			<span className="sr-only">Toggle language</span>
		</button>
	);
}
