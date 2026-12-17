import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

// The address the site is served from. The GitHub Pages workflow sets it, such as
// https://advisorlauren-developers.github.io/advl.ai; without it the site sits at the root of the
// live domain.
const siteUrl = new URL(process.env.SITE_URL ?? 'https://advl.ai');

export default defineConfig({
	plugins: [
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},

			// The site is deployed as static files, so every page is prerendered into `build/`.
			// `404.html` is the page a static host shows for unknown addresses.
			adapter: adapter({ fallback: '404.html' }),

			paths: {
				// The folder the site lives in, such as "/advl.ai", or "" at the root of a domain.
				// Links made with `resolve()` and `asset()` start with it.
				// A URL's path always starts with a slash, so without the last one it is "" or "/…".
				base: siteUrl.pathname.replace(/\/$/, '') as '' | `/${string}`,
				// Root-relative asset paths keep a page working when a host serves it without its trailing slash.
				relative: false,
				// Built pages see this as their origin, so full addresses in link previews point at the live site.
				origin: siteUrl.origin
			}
		})
	],

	// The dev server only serves files from folders SvelteKit allows; photos in `content/` need this.
	server: { fs: { allow: ['content'] } }
});
