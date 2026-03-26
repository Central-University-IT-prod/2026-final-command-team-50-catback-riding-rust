'use client';

import {
	AlertDialog,
	AlertDialogAction,
	AlertDialogCancel,
	AlertDialogContent,
	AlertDialogDescription,
	AlertDialogFooter,
	AlertDialogHeader,
	AlertDialogTitle,
	AlertDialogTrigger,
} from '@shadcn/alert-dialog';
import {
	DropdownMenu,
	DropdownMenuContent,
	DropdownMenuItem,
	DropdownMenuLabel,
	DropdownMenuSeparator,
	DropdownMenuTrigger,
} from '@shadcn/dropdown-menu';
import { authClient } from '@tealdeer/auth/client';
import { useTranslations } from 'next-intl';

import { useRouter } from '@/shared/config/navigation';
import { BaseAvatar } from '@/shared/ui';

export default function AvatarUserDropdown({ src }: { src?: string | null }) {
	const router = useRouter();
	const t = useTranslations('Profile');
	const bt = useTranslations('Base');
	const handleSignOut = async () => {
		await authClient.signOut();
		router.push('/login');
		router.refresh();
	};

	return (
		<DropdownMenu>
			<DropdownMenuTrigger asChild>
				<button className="rounded-full">
					<BaseAvatar src={src} />
				</button>
			</DropdownMenuTrigger>

			<DropdownMenuContent>
				<DropdownMenuLabel>{t('dropmenu.account')}</DropdownMenuLabel>
				<DropdownMenuSeparator />

				<DropdownMenuItem
					onSelect={() => {
						router.push('/profile');
						router.refresh();
					}}
				>
					{t('dropmenu.profile')}
				</DropdownMenuItem>

				<AlertDialog>
					<AlertDialogTrigger asChild>
						<DropdownMenuItem onSelect={(e) => e.preventDefault()}>
							{t('dropmenu.logout.button')}
						</DropdownMenuItem>
					</AlertDialogTrigger>

					<AlertDialogContent>
						<AlertDialogHeader>
							<AlertDialogTitle>{t('dropmenu.logout.attention.header')}</AlertDialogTitle>
							<AlertDialogDescription>
								{t('dropmenu.logout.attention.footer')}
							</AlertDialogDescription>
						</AlertDialogHeader>

						<AlertDialogFooter>
							<AlertDialogCancel>{bt('cancel')}</AlertDialogCancel>
							<AlertDialogAction onClick={handleSignOut} className="hover:bg-red-500">
								{t('dropmenu.logout.button')}
							</AlertDialogAction>
						</AlertDialogFooter>
					</AlertDialogContent>
				</AlertDialog>
			</DropdownMenuContent>
		</DropdownMenu>
	);
}
