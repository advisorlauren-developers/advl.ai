import { getPageNav, listContactTopics } from '#lib/content/navigation.server.ts';
import { defaultLocale, localeEntries } from '#lib/i18n/locales.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = localeEntries;

export const load: PageServerLoad = ({ params }) => {
	const locale = params.lang ?? defaultLocale;
	return { nav: getPageNav(locale, 'contact'), contactTopics: listContactTopics(locale) };
};
