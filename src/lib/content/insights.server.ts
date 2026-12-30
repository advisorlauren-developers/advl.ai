import type { Locale } from '#lib/i18n/locales.ts';
import { newestFirst } from './dates.server.ts';
import { listNews } from './newsroom.server.ts';
import { listPublications } from './publications.server.ts';

/** A press article or a paper as one row of the insights list. Both link to their source. */
export type Story = {
	/** Named after the folder in `content/` the story comes from. */
	kind: 'newsroom' | 'publications';
	slug: string;
	/** Language of the title. Differs from the requested locale after a fallback. */
	locale: Locale;
	title: string;
	/** "2026-10-30", or only "2026-09" or "2025" when the day or month is not known. */
	date: string;
	link: string;
};

/** Every press article and paper in `locale` as one list, newest first. */
export function listStories(locale: Locale): Story[] {
	const pick =
		(kind: Story['kind']) =>
		({ slug, locale, title, date, link }: Omit<Story, 'kind'>): Story => ({
			kind,
			slug,
			locale,
			title,
			date,
			link
		});
	return [
		...listNews(locale).map(pick('newsroom')),
		...listPublications(locale).map(pick('publications'))
	].sort(newestFirst);
}
