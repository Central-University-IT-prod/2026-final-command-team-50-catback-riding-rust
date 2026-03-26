'use client';

import { createSyncStoragePersister } from '@tanstack/query-sync-storage-persister';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { PersistQueryClientProvider } from '@tanstack/react-query-persist-client';
import { useState } from 'react';

export default function Providers({ children }: { children: React.ReactNode }) {
	const [queryClient] = useState(
		() =>
			new QueryClient({
				defaultOptions: {
					queries: {
						gcTime: 1000 * 60 * 60 * 24,
						staleTime: 1000 * 60 * 5,
						refetchOnWindowFocus: false,
						retry: 1,
					},
				},
			}),
	);

	const [persister] = useState(() =>
		typeof window !== 'undefined'
			? createSyncStoragePersister({ storage: window.localStorage })
			: null,
	);

	if (!persister) {
		return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
	}

	return (
		<PersistQueryClientProvider
			client={queryClient}
			persistOptions={{
				persister,
				maxAge: 1000 * 60 * 60 * 24,
				buster: 'v1',
			}}
		>
			{children}
		</PersistQueryClientProvider>
	);
}
