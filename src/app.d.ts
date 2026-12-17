import type { Locale } from '#lib/i18n/locales.ts';

// See https://svelte.dev/docs/kit/types#app.d.ts
// for information about these interfaces
declare global {
	namespace App {
		// interface Error {}
		// interface Locals {}
		interface PageData {
			/** Set by the `[lang]` layout; missing on pages outside a locale. */
			locale?: Locale;
		}
		// interface PageState {}
		// interface Platform {}
	}
}

export {};
