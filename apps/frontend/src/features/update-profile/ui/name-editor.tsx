// [path]: apps/frontend/src/features/update-profile/ui/name-editor.tsx

'use client';

import { Button } from '@shadcn/button';
import { useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import { updateUserNameAction } from '../api/update-user-name';

export default function NameEditor({ currentName }: { currentName: string }) {
	const [isEditing, setIsEditing] = useState(false);
	const [name, setName] = useState(currentName);
	const [error, setError] = useState<string | null>(null);
	const [isLoading, setIsLoading] = useState(false);
	const router = useRouter();
	const t = useTranslations('Profile');
	const bt = useTranslations('Base');

	const handleSave = async () => {
		setIsLoading(true);
		setError(null);

		const formData = new FormData();
		formData.append('name', name);

		const result = await updateUserNameAction(formData);

		if (result.success) {
			setIsEditing(false);
			router.refresh();
		} else {
			setError(result.error || t('errors.updateName'));
		}

		setIsLoading(false);
	};

	const handleCancel = () => {
		setName(currentName);
		setError(null);
		setIsEditing(false);
	};

	if (isEditing) {
		return (
			<div className="p-6 bg-secondary/50 rounded-xl border border-border/50 shadow-custom-sm transition-all hover:shadow-custom-md hover:border-border">
				<p className="text-sm text-muted-foreground mb-2">{t('name')}</p>
				<input
					type="text"
					value={name}
					onChange={(e) => setName(e.target.value)}
					className="w-full px-4 py-2 mb-3 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
					placeholder={t('namePlaceholder')}
					disabled={isLoading}
				/>
				{error && <p className="text-sm text-red-500 mb-3">{error}</p>}
				<div className="flex gap-2">
					<Button onClick={handleSave} disabled={isLoading} className="flex-1">
						{isLoading ? t('saving') : t('save')}
					</Button>
					<Button onClick={handleCancel} variant="outline" disabled={isLoading} className="flex-1">
						{bt('cancel')}
					</Button>
				</div>
			</div>
		);
	}

	return (
		<div className="p-6 bg-secondary/50 rounded-xl border border-border/50 shadow-custom-sm transition-all hover:shadow-custom-md hover:border-border">
			<p className="text-sm text-muted-foreground mb-2">{t('name')}</p>
			<div className="flex justify-between items-center">
				<p className="font-semibold text-lg">{currentName}</p>
				<Button onClick={() => setIsEditing(true)} variant="outline" size="sm">
					{t('changeName')}
				</Button>
			</div>
		</div>
	);
}
