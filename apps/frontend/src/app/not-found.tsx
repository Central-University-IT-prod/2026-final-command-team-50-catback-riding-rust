// [path]: apps/frontend/src/app/not-found.tsx

import '@/app/styles/globals.css';

import { NextIntlClientProvider } from 'next-intl';

import { NotFoundContent } from '@/shared/ui';

const NotFound = () => {
	return (
		<html lang="ru" suppressHydrationWarning>
			<body>
				<NextIntlClientProvider locale="ru">
					<NotFoundContent />
				</NextIntlClientProvider>
			</body>
		</html>
	);
};

export default NotFound;
