import { defaultLocale } from '#lib/i18n/locales.ts';
import type { LayoutLoad } from './$types';

export const load: LayoutLoad = ({ params, data }) => {
	// Pass on what the server load read from the content files.
	// An address without a locale prefix is in the default locale.
	return { ...data, locale: params.lang ?? defaultLocale };
};
