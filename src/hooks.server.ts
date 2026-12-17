import type { Handle } from '@sveltejs/kit/hooks';
import { defaultLocale, isLocale } from '#lib/i18n/locales.ts';

// Runs while pages are prerendered at build time; a static host runs no server code.
export const handle: Handle = ({ event, resolve }) => {
	const { lang } = event.params;
	const locale = isLocale(lang) ? lang : defaultLocale;

	return resolve(event, {
		transformPageChunk: ({ html }) => html.replace('%lang%', locale)
	});
};
