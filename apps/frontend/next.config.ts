// [path]: apps/frontend/next.config.ts

import { resolve } from 'path';

const envPath = resolve(import.meta.dirname, '../../.env');
try {
	process.loadEnvFile(envPath);
} catch {
	// .env file is optional (e.g. in Docker where env vars are set externally)
}

import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const API_BASE_URL = process.env.API_BASE_URL || 'http://localhost:8000';

const withNextIntl = createNextIntlPlugin('./src/i18n.ts');
const nextConfig: NextConfig = {
	output: 'standalone',
	reactCompiler: true,
	trailingSlash: true,
	images: {
		unoptimized: true,
	},
	transpilePackages: ['next-intl', 'use-intl'],
	async rewrites() {
		return [
			{
				source: '/api/auth/:path*',
				destination: `${API_BASE_URL}/api/auth/:path*`,
			},
			{
				source: '/api/user/:path*',
				destination: `${API_BASE_URL}/api/user/:path*`,
			},
		];
	},
};

export default withNextIntl(nextConfig);
