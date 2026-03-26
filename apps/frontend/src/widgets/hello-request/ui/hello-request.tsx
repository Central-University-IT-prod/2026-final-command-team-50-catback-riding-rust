// [path]: apps/frontend/src/widgets/hello-request/ui/hello-request.tsx

'use client';

import { helloOptions } from '@packages/utils/src/api/@tanstack/react-query.gen';
import { useQuery } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import { RequestBadge } from '@/shared/ui';

export function HelloRequest() {
	const t = useTranslations('Home');
	const [showHello, setShowHello] = useState(false);

	const {
		data: messageData,
		isFetching: isHelloFetching,
		refetch: refetchHello,
	} = useQuery({
		...helloOptions(),
		enabled: false,
		staleTime: 5 * 60 * 1000,
	});

	const handleHelloClick = () => {
		setShowHello(true);
		refetchHello();
	};

	return (
		<div className="space-y-6">
			<RequestBadge text="hello" method="GET" />
			<div className="flex justify-center flex-col items-center mt-6">
				<button
					className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold shadow-custom-md hover:shadow-custom-lg transition-all hover-scale mb-6 disabled:opacity-50"
					onClick={handleHelloClick}
					disabled={isHelloFetching}
				>
					{t('hello.button')}
				</button>
				<div className="w-full max-w-2xl p-6 bg-card rounded-xl shadow-custom-lg border border-border">
					<p className="text-sm text-muted-foreground mb-2">{t('hello.responseTitle')}</p>
					<p className="text-lg font-semibold">
						{(showHello && messageData?.message) || t('hello.placeholder')}
					</p>
				</div>
			</div>
		</div>
	);
}
