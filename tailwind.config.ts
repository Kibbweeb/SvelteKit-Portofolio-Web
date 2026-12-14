import type { Config } from 'tailwindcss';

export default {
	content: ['./src/**/*.{html,js,svelte,ts}'],
	theme: {
		extend: {
			width: {
				'12.5': '3.125rem',
				'0.5': '0.125rem',
				'1': '0.25rem'
			},
			height: {
				'0.5': '0.125rem',
				'1': '0.25rem'
			},
			size: {
				'0.5': '0.125rem',
				'1': '0.25rem'
			}
		}
	},
	plugins: []
} satisfies Config;