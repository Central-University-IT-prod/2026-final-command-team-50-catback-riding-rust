'use client';

import { analyzeOptions } from '@packages/utils/src/api/@tanstack/react-query.gen';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@shadcn/table';
import { useQuery } from '@tanstack/react-query';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

import { Card, RequestBadge } from '@/shared/ui';

export function AnalyzeDashboard() {
	const t = useTranslations('Home');
	const [showAnalyze, setShowAnalyze] = useState(false);

	const {
		data: analyzeData,
		isFetching: isAnalyzeFetching,
		refetch: refetchAnalyze,
	} = useQuery({
		...analyzeOptions({
			query: {
				latitude: 55,
				longitude: 37,
				address: 'Moscow',
				area: 25,
			},
		}),
		enabled: false,
		staleTime: 1 * 60 * 1000,
	});

	const handleAnalyzeClick = () => {
		setShowAnalyze(true);
		refetchAnalyze();
	};

	return (
		<main className="space-y-6 mt-12">
			<RequestBadge text="Analyze" method="POST" />
			<div className="flex flex-col justify-center items-center">
				<button
					className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold shadow-custom-md hover:shadow-custom-lg transition-all hover-scale mb-6 disabled:opacity-50"
					onClick={handleAnalyzeClick}
					disabled={isAnalyzeFetching}
				>
					{t('analyze.button')}
				</button>

				<div className="w-full grid grid-cols-1 lg:grid-cols-3 gap-7">
					<Card title={t('analyze.priceCard')}>
						<div className="text-3xl font-bold text-primary">
							{showAnalyze && analyzeData?.predicted_price
								? `₽${analyzeData.predicted_price}`
								: '—'}
						</div>
					</Card>

					<Card title={t('analyze.statsCard')}>
						<Table>
							<TableHeader>
								<TableRow className="flex justify-between w-full">
									<TableHead className="w-1/2 border-r">{t('analyze.table.name')}</TableHead>
									<TableHead className="w-1/2 text-center">{t('analyze.table.value')}</TableHead>
								</TableRow>
							</TableHeader>
							{showAnalyze && analyzeData?.stats ? (
								[
									{ label: t('analyze.table.population'), value: analyzeData.stats.population },
									{ label: 'Wildberries', value: analyzeData.stats.count_wb },
									{ label: 'Ozon', value: analyzeData.stats.count_ozon },
									{
										label: t('analyze.table.pharmacies'),
										value: analyzeData.stats.count_pharmacies,
									},
									{ label: 'Метро', value: analyzeData.stats.count_metro },
									{ label: t('analyze.table.shops'), value: analyzeData.stats.count_shops },
								].map((item) => (
									<TableBody key={item.label}>
										<TableRow className="flex justify-between w-full">
											<TableCell className="w-1/2 border-r border-b">{item.label}</TableCell>
											<TableCell className="w-1/2 text-center border-b">{item.value}</TableCell>
										</TableRow>
									</TableBody>
								))
							) : (
								<TableBody>
									<TableRow>
										<TableCell colSpan={2} className="text-center text-muted-foreground p-4">
											{t('analyze.empty')}
										</TableCell>
									</TableRow>
								</TableBody>
							)}
						</Table>
					</Card>

					<Card title={t('analyze.marketCard')}>
						{showAnalyze && analyzeData?.analyses?.length ? (
							analyzeData.analyses.map(({ marketplace, can_open, tariffs, subsidy }) => (
								<div
									key={marketplace}
									className="p-4 bg-secondary/30 rounded-lg border border-border/50"
								>
									<div className="font-semibold mb-2">{marketplace}</div>

									<div className="space-y-1 text-sm">
										<div className="flex justify-between">
											<span className="text-muted-foreground">{t('analyze.canOpen')}</span>
											<span
												className={
													can_open
														? 'text-green-500 font-semibold'
														: 'text-red-500 font-semibold'
												}
											>
												{can_open ? t('analyze.yes') : t('analyze.no')}
											</span>
										</div>

										<div className="flex justify-between">
											<span className="text-muted-foreground">{t('analyze.tariffs')}</span>
											<span>{tariffs.length}</span>
										</div>

										{subsidy && (
											<>
												<div className="flex justify-between">
													<span className="text-muted-foreground">{t('analyze.subsidy')}</span>
													<span>{subsidy.subsidy_type}</span>
												</div>
												<div className="flex justify-between">
													<span className="text-muted-foreground">{t('analyze.size')}</span>
													<span>{subsidy.subsidy_size}</span>
												</div>
											</>
										)}
									</div>
								</div>
							))
						) : (
							<p className="text-muted-foreground text-sm">{t('analyze.empty')}</p>
						)}
					</Card>
				</div>
			</div>
		</main>
	);
}
