import { defineParams } from '@sveltejs/kit/params';
import { defaultLocale, isLocale } from '#lib/i18n/locales.ts';

export const params = defineParams({
	// The default locale has no prefix, so only the other locales match.
	// Anything else, such as `/fr/...` or `/en/...`, is a 404.
	locale: (param) => (isLocale(param) && param !== defaultLocale ? param : undefined)
});
