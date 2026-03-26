// [path]: packages/utils/openapi-ts.config.ts

import { defineConfig } from '@hey-api/openapi-ts';

export default defineConfig({
	input: './openapi.json',
	output: {
		path: 'src/api',
		lint: 'eslint',
		format: 'prettier',
	},
	plugins: [
		'@hey-api/client-fetch',
		'@hey-api/schemas',
		'@hey-api/sdk',
		{
			name: '@tanstack/react-query',
			queryOptions: true,
			infiniteQueryOptions: true,
			mutationOptions: true,
		},
		{
			enums: 'javascript',
			name: '@hey-api/typescript',
		},
	],
});
