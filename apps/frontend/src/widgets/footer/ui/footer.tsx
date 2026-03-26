// [path]: apps/frontend/src/widgets/footer/ui/footer.tsx

import Link from 'next/link';
import { useTranslations } from 'next-intl';

const Footer = () => {
	const t = useTranslations('Footer');
	const currentYear = new Date().getFullYear();

	return (
		<footer className="mt-auto border-t border-border bg-header shadow-custom-sm">
			<div className="container mx-auto px-4 py-8">
				<div className="flex flex-col md:flex-row justify-between items-center gap-4">
					<p className="text-sm text-muted-foreground">
						© {currentYear} TealDeer. {t('protected')}
					</p>
					<div className="flex gap-6">
						<Link
							href="https://шахофпобеда.рф"
							className="text-sm text-muted-foreground hover:text-foreground transition-colors"
						>
							{t('confident')}
						</Link>
						<Link
							href="https://шахофпобеда.рф"
							className="text-sm text-muted-foreground hover:text-foreground transition-colors"
						>
							{t('terms')}
						</Link>
					</div>
				</div>
			</div>
		</footer>
	);
};

export default Footer;
