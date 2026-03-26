// [path]: apps/frontend/jest.config.ts

import type { Config } from 'jest';
import nextJest from 'next/jest.js';
const createJestConfig = nextJest({
	dir: './',
});
const config: Config = {
	testEnvironment: 'jsdom',
	setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
	clearMocks: true,

	moduleNameMapper: {
		'^@/(.*)$': '<rootDir>/src/$1',
		'^@shadcn/(.*)$': '<rootDir>/../../packages/ui/src/components/ui/$1',
		'^@ui/(.*)$': '<rootDir>/../../packages/ui/src/$1',
		'^@tealdeer/auth/client$': '<rootDir>/../../packages/auth/src/client.ts',
		'^@tealdeer/auth$': '<rootDir>/../../packages/auth/src/index.ts',
		'^@packages/(.*)$': '<rootDir>/../../packages/$1',
		'\\.(css|less|sass|scss)$': 'identity-obj-proxy',
	},

	roots: ['<rootDir>', '<rootDir>/../../packages'],
};

export default createJestConfig(config);
