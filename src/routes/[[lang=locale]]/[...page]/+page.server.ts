import { resolve } from '$app/paths';
import { error, redirect } from '@sveltejs/kit';
import { pageAddress } from '#lib/content/address.ts';
import { findPage, listPages, listParts } from '#lib/content/pages.server.ts';
import { defaultLocale, localeParams, localePrefix, locales } from '#lib/i18n/locales.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

/**
 * Pages of the public site that became part of another page. Their old addresses lead to where
 * the content is now, so links kept elsewhere still arrive.
 */
const moved: Record<string, string> = {
	team: 'company/team',
	milestones: 'company/milestones',
	newsroom: 'insights',
	publications: 'insights'
};

// One entry per page of `content/pages/<locale>.json` and per moved address, in every locale.
// A part has no page.
export const entries: EntryGenerator = () =>
	locales.flatMap((locale) =>
		[
			...listPages(locale)
				.map((page) => page.path)
				.filter((path) => !path.includes('/')),
			...Object.keys(moved)
		].map((page) => ({ ...localeParams(locale), page }))
	);

export const load: PageServerLoad = ({ params }) => {
	const locale = params.lang ?? defaultLocale;
	// This route takes every address no other route does, so most of what it sees is not a page.
	// A path of several steps arrives with the address's closing slash still on it; it would name
	// a part, which shows on its page only.
	const path = params.page.replace(/\/$/, '');
	if (moved[path]) redirect(308, `${resolve(localePrefix(locale))}${pageAddress(moved[path])}`);

	const detail = path.includes('/') ? undefined : findPage(locale, path);
	if (!detail) error(404);

	return {
		detail,
		// The products of a line or of a platform, each a section of this page.
		parts: listParts(locale, detail.path)
	};
};
