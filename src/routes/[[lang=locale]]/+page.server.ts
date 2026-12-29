import { listStories } from '#lib/content/insights.server.ts';
import { listContactTopics } from '#lib/content/navigation.server.ts';
import { findPage } from '#lib/content/pages.server.ts';
import { listPartnerRows } from '#lib/content/partners.server.ts';
import { defaultLocale, localeEntries, type Locale } from '#lib/i18n/locales.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = localeEntries;

/** Only what a card shows, so the home page does not carry every page's text. */
function summarize(locale: Locale, path: string) {
	const page = findPage(locale, path);
	if (!page) throw new Error(`home: content/pages has no "${path}"`);
	const { name, tagline, lead, image } = page;
	return { path, name, tagline, lead, image };
}

export const load: PageServerLoad = ({ params }) => {
	const locale = params.lang ?? defaultLocale;
	// Each id also names the card's own text in the messages, such as `home.physical.edge.text`.
	const cases = [
		['energy', 'use-cases/blade-inspection'],
		['defense', 'use-cases/shipboard-landing'],
		['industrial', 'use-cases/inspection-image-quality']
	] as const;
	return {
		products: (['edge', 'studio', 'command'] as const).map((id) => ({
			id,
			...summarize(locale, `physical-ai/${id}`)
		})),
		cases: cases.map(([id, path]) => ({ id, ...summarize(locale, path) })),
		platform: summarize(locale, 'secure-ai'),
		modules: (['knowledge', 'agent', 'mlops'] as const).map((id) => ({
			id,
			...summarize(locale, `secure-ai/${id}`)
		})),
		// Only the newest, so the page does not carry the whole list.
		stories: listStories(locale).slice(0, 3),
		logoRows: listPartnerRows(locale),
		contactTopics: listContactTopics(locale)
	};
};
