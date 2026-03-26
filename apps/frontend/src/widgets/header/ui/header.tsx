// [path]: apps/frontend/src/widgets/header/ui/header.tsx

import { ModeToggle } from '@shadcn/mode-toggle';
import Image from 'next/image';
import Link from 'next/link';

import { getUserIcon } from '@/entities/user';
import { AvatarUserDropdown } from '@/features/auth';
import { LanguageToggle } from '@/features/language-toggle';
import getSession from '@/shared/api/get-session';

const Header = async () => {
	const session = await getSession();
	const icon = session ? await getUserIcon() : null;
	return (
		<header className="sticky top-0 z-50 w-full border-b border-border bg-header backdrop-blur supports-backdrop-filter:bg-header/95 shadow-custom-sm">
			<div className="container mx-auto flex h-16 items-center justify-between px-4">
				<div className="flex items-center gap-6">
					<Link href="/" className="flex items-center gap-2 transition-opacity hover:opacity-80">
						<Image width={40} height={40} src="/TealDeer.png" alt="Логотип Команды" />
						<span className="text-xl font-bold text-foreground">TealDeer</span>
					</Link>
				</div>

				<div className="flex items-center gap-4">
					<ModeToggle />
					<LanguageToggle />
					{session ? <AvatarUserDropdown src={icon} /> : null}
				</div>
			</div>
		</header>
	);
};

export default Header;
