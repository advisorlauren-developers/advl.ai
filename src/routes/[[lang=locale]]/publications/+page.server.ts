import { listPublications } from '#lib/content/publications.server.ts';
import { getPageNav } from '#lib/content/navigation.server.ts';
import { defaultLocale, localeEntries } from '#lib/i18n/locales.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = localeEntries;

export const load: PageServerLoad = ({ params }) => {
	const locale = params.lang ?? defaultLocale;
	return { nav: getPageNav(locale, 'publications'), papers: listPublications(locale) };
};
