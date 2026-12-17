import { listPublications } from '#lib/content/publications.server.ts';
import { defaultLocale, localeEntries } from '#lib/i18n/locales.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = localeEntries;

export const load: PageServerLoad = ({ params }) => {
	return { papers: listPublications(params.lang ?? defaultLocale) };
};
