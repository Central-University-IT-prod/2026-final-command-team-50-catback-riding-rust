// [path]: apps/frontend/src/widgets/header/__tests__/header.spec.tsx

import { render, screen } from '@testing-library/react';

import Header from '../ui/header';

jest.mock('@/shared/api/get-session', () => ({
	__esModule: true,
	default: jest.fn().mockResolvedValue({
		user: { name: 'Test User', email: 'test@example.com' },
	}),
}));

jest.mock('@/entities/user', () => ({
	getUserIcon: jest.fn().mockReturnValue('/avatar.png'),
}));

describe('Header Component', () => {
	it('should render header with text', async () => {
		const jsx = await Header();
		render(jsx);

		expect(screen.getByText('TealDeer')).toBeInTheDocument();
	});
});
