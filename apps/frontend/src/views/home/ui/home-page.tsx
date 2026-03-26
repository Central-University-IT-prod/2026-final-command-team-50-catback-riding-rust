import { AnalyzeDashboard } from '@/widgets/analyze-dashboard';
import { CounterDemo } from '@/widgets/counter-demo';
import { HelloRequest } from '@/widgets/hello-request';

export default function HomePage() {
	return (
		<>
			<CounterDemo />
			<div className="container mx-auto p-8 space-y-8">
				<HelloRequest />
				<AnalyzeDashboard />
			</div>
		</>
	);
}
