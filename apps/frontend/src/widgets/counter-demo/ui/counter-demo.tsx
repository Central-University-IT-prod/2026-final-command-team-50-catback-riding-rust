// [path]: apps/frontend/src/widgets/counter-demo/ui/counter-demo.tsx

'use client';

import { Button } from '@shadcn/button';
import { useTranslations } from 'next-intl';

import { useStore } from '@/features/counter';

export function CounterDemo() {
	const t = useTranslations('Home');
	const { count, text, increment, updateText, reset } = useStore();

	return (
		<div className="flex flex-col justify-center border-grey-300 items-center p-4 space-y-4 bg-secondary/20">
			<div className="flex flex-col justify-center items-center gap-4">
				<div>{t('counter.label', { count })}</div>
				<Button className="hover-scale" onClick={() => increment()}>
					{t('counter.increment')}
				</Button>
				<div>{t('counter.textLabel', { text })}</div>
				<Button className="hover-scale" onClick={() => updateText('New text')}>
					{t('counter.update')}
				</Button>
			</div>
			<Button
				className="border-2 border-grey cursor-pointer"
				variant="outline"
				onClick={() => reset()}
			>
				{t('counter.reset')}
			</Button>
		</div>
	);
}
