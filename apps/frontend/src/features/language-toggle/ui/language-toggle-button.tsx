// [path]: apps/frontend/src/features/language-toggle/ui/language-toggle-button.tsx

'use client';

import { Button } from '@shadcn/button';
import { useLocale, useTranslations } from 'next-intl';
import { useTransition } from 'react';

import { usePathname, useRouter } from '@/shared/config/navigation';

export function LanguageToggleButton() {
	const router = useRouter();
	const pathname = usePathname();
	const locale = useLocale();
	const [isPending, startTransition] = useTransition();
	const t = useTranslations('Profile');

	const toggleLanguage = () => {
		const nextLocale = locale === 'ru' ? 'en' : 'ru';

		startTransition(() => {
			router.replace(pathname, { locale: nextLocale });
		});
	};

	return (
		<div className="flex justify-between items-center w-full">
			<p className="font-semibold text-lg uppercase">{locale}</p>
			<Button onClick={toggleLanguage} variant="outline" size="sm" disabled={isPending}>
				{isPending ? '...' : t('changeLanguage')}
			</Button>
		</div>
	);
}
