import { caseFields } from '#lib/content/fields.ts';
import { getPageNav } from '#lib/content/navigation.server.ts';
import { listCases } from '#lib/content/pages.server.ts';
import { defaultLocale, localeParams, locales } from '#lib/i18n/locales.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

// Every use case, then one list per industry, in every locale.
export const entries: EntryGenerator = () =>
	locales.flatMap((locale) => [
		localeParams(locale),
		...caseFields.map((field) => ({ ...localeParams(locale), field }))
	]);

export const load: PageServerLoad = ({ params }) => {
	const locale = params.lang ?? defaultLocale;
	const { field } = params;
	return {
		nav: getPageNav(locale, field ? `use-cases/${field}` : 'use-cases'),
		// Only what a row shows, so the list does not carry every case's text.
		cases: listCases(locale)
			.filter((page) => !field || page.field === field)
			.map(({ path, name, label, lead, image }) => ({ path, name, label, lead, image }))
	};
};
