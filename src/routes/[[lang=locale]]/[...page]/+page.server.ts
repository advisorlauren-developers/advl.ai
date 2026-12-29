import { error } from '@sveltejs/kit';
import { getPageNav, pageLabel } from '#lib/content/navigation.server.ts';
import { findPage, listPages } from '#lib/content/pages.server.ts';
import { defaultLocale, localeParams, locales } from '#lib/i18n/locales.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

// One entry per page of `content/pages/<locale>.json`, in every locale.
export const entries: EntryGenerator = () =>
	locales.flatMap((locale) =>
		listPages(locale).map((page) => ({ ...localeParams(locale), page: page.path }))
	);

export const load: PageServerLoad = ({ params }) => {
	const locale = params.lang ?? defaultLocale;
	// This route takes every address no other route does, so most of what it sees is not a page.
	// A path of several steps arrives with the address's closing slash still on it.
	const detail = findPage(locale, params.page.replace(/\/$/, ''));
	if (!detail) error(404);

	return {
		detail,
		nav: getPageNav(locale, detail.path),
		related: detail.related.map((path) => ({ path, label: pageLabel(locale, path) }))
	};
};
