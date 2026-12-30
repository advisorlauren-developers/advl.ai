import { error } from '@sveltejs/kit';
import { findPage, listPages, listParts } from '#lib/content/pages.server.ts';
import { defaultLocale, localeParams, locales } from '#lib/i18n/locales.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

// One entry per page of `content/pages/<locale>.json`, in every locale. A part has no page.
export const entries: EntryGenerator = () =>
	locales.flatMap((locale) =>
		listPages(locale)
			.filter((page) => !page.path.includes('/'))
			.map((page) => ({ ...localeParams(locale), page: page.path }))
	);

export const load: PageServerLoad = ({ params }) => {
	const locale = params.lang ?? defaultLocale;
	// This route takes every address no other route does, so most of what it sees is not a page.
	// A path of several steps arrives with the address's closing slash still on it; it would name
	// a part, which shows on its page only.
	const path = params.page.replace(/\/$/, '');
	const detail = path.includes('/') ? undefined : findPage(locale, path);
	if (!detail) error(404);

	return {
		detail,
		// The products of a line or of a platform, each a section of this page.
		parts: listParts(locale, detail.path)
	};
};
