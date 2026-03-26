// [path]: apps/frontend/src/features/avatar-upload/ui/avatar-upload-button.tsx

'use client';

import { BaseAvatar } from '@/shared/ui';

import { useAvatarUpload } from '../model/use-avatar-upload';
import { AvatarOverlay } from './avatar-overlay';

export default function AvatarUploadButton({ src }: { src?: string | null }) {
	const { fileInputRef, isUploading, currentSrc, handleFileChange, openFilePicker } =
		useAvatarUpload(src);

	return (
		<div className="relative">
			<input
				ref={fileInputRef}
				type="file"
				accept="image/jpeg,image/jpg,image/png,image/webp,image/gif"
				onChange={handleFileChange}
				className="hidden"
				disabled={isUploading}
			/>

			<button
				onClick={openFilePicker}
				disabled={isUploading}
				className="relative rounded-full group disabled:opacity-50 disabled:cursor-not-allowed"
			>
				<BaseAvatar src={currentSrc} className="w-32 h-32 md:w-40 md:h-40 m-0 rounded-full" />
				<AvatarOverlay isUploading={isUploading} />
			</button>
		</div>
	);
}
