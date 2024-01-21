import adapter from '@sveltejs/adapter-node';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	// Consult https://kit.svelte.dev/docs/integrations#preprocessors
	// for more information about preprocessors
	preprocess: [vitePreprocess({})],

	kit: {
		alias: {
			"libs": "./src/lib/",
			"components": "./src/lib/components/",
			"pages": "./src/pages/",
			"routes": "./src/routes/",
			"stores": "./src/lib/stores",
			"$assets": "./src/assets/",
			"@/stores": "./src/lib/stores.ts",
			"@/*": "./src/*",
			"@/lib/": "./src/lib/",
			"@/components/": "./src/lib/components/",
			"@/pages/*": "./src/pages/*",
			"@/routes/*": "./src/routes/*",
			"@/stores/*": "./src/stores/*",
		},
		adapter: adapter({
			out: 'build',
		}),
		csrf: {
			checkOrigin: false,
		}
	}
};

export default config;
