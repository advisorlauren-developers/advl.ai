import { listNews } from '#lib/content/newsroom.server.ts';
import { listPartnerRows } from '#lib/content/partners.server.ts';
import { listProductTiles } from '#lib/content/products.server.ts';
import { listPublications } from '#lib/content/publications.server.ts';
import { defaultLocale, localeEntries } from '#lib/i18n/locales.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = localeEntries;

export const load: PageServerLoad = ({ params }) => {
	const locale = params.lang ?? defaultLocale;
	return {
		// Only what the tiles show, so the page does not carry every product's details.
		tiles: listProductTiles(locale),
		// Only the newest stories, so the page does not carry the whole newsroom.
		news: listNews(locale).slice(0, 3),
		papers: listPublications(locale).slice(0, 3),
		logoRows: listPartnerRows(locale)
	};
};
