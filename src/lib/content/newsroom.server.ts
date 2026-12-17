import type { Locale } from '#lib/i18n/locales.ts';
import { newestFirst, readDate } from './dates.server.ts';
import { parseMarkdown, readContentPath } from './markdown.server.ts';
import { pickLocale, requireMatchingTranslations } from './translations.server.ts';

/**
 * One press article on the newsroom page, from `content/newsroom/<slug>/`. It links to the original
 * article. Each folder holds `cover.jpg` and an `<locale>.md` file per language, all front matter:
 *
 *     title: Renewable energy inspection model unveiled with KOSPO
 *     date: 2026-02-27
 *     source: The Fact
 *     link: https://news.tf.co.kr/read/economy/2297189.htm
 *     coverage:
 *       - source: Newsis
 *         link: https://www.newsis.com/view/NISX20260227_0003529420
 *
 * `coverage` is optional and may list any number of articles. Papers live apart, in
 * `content/publications/`.
 */
export type NewsItem = {
	slug: string;
	/** Language of the text. Differs from the requested locale after a fallback. */
	locale: Locale;
	title: string;
	/** "2026-10-30", or only "2026-09" or "2025" when the day or month is not known. */
	date: string;
	/** Name of the outlet. */
	source: string;
	/** Leads the newsroom as a wide card. Without one, the newest item does. */
	featured: boolean;
	/** Address of the original article. */
	link: string;
	/** Address of the built cover photo. */
	cover: string;
	/** Other outlets' articles on the same news, from the `coverage` list in the front matter. */
	coverage: { source: string; link: string }[];
};

// Bundled at build time, so nothing reads the file system at runtime.
const files = import.meta.glob<string>('/content/newsroom/*/*.md', {
	eager: true,
	query: '?raw',
	import: 'default'
});

// Imported as assets, so the build copies each cover and returns its address.
const covers = import.meta.glob<string>('/content/newsroom/*/cover.jpg', {
	eager: true,
	import: 'default'
});

/** Every translation of each item, keyed by folder name. */
const items = new Map<string, Partial<Record<Locale, NewsItem>>>();

for (const [path, source] of Object.entries(files)) {
	const { slug, locale } = readContentPath(path);
	items.set(slug, { ...items.get(slug), [locale]: parseItem(path, slug, locale, source) });
}

// Only the title and the outlet's name may differ between translations, so a date, link or setting
// changed in one file alone stops the build.
for (const [slug, translations] of items) {
	requireMatchingTranslations(`content/newsroom/${slug}`, translations, (item) =>
		[
			`date ${item.date}`,
			`link ${item.link}`,
			`featured ${item.featured}`,
			`coverage ${item.coverage.map(({ link }) => link).join(' ') || '-'}`
		].join(', ')
	);
}

/** List every item in `locale`, newest first, using a fallback locale for any not translated yet. */
export function listNews(locale: Locale): NewsItem[] {
	return [...items.values()]
		.map((translations) => pickLocale(translations, locale))
		.filter((item) => item !== undefined)
		.sort(newestFirst);
}

/** Check the front matter fields, including the list of other outlets' articles. */
function parseItem(path: string, slug: string, locale: Locale, source: string): NewsItem {
	const { fields, lists, body } = parseMarkdown(path, source);

	const { title, link } = fields;
	if (!title || !fields.source || !link) {
		throw new Error(`${path}: front matter needs a title, a source and a link`);
	}
	const date = readDate(path, fields.date);

	// Coverage used to be written as links below the front matter; nothing there is read now.
	if (body.trim()) {
		throw new Error(`${path}: list other outlets' articles under coverage in the front matter`);
	}

	const cover = covers[`/content/newsroom/${slug}/cover.jpg`];
	if (!cover) throw new Error(`${path}: add the article's photo next to it as cover.jpg`);

	const coverage = (lists.coverage ?? []).map((entry, index) => {
		if (!entry.source || !entry.link) {
			throw new Error(`${path}: coverage entry ${index + 1} needs a source and a link`);
		}
		return { source: entry.source, link: entry.link };
	});

	// Each article is listed once, and not again as the main article.
	const links = [link, ...coverage.map((article) => article.link)];
	const repeated = links.find((address, index) => links.indexOf(address) !== index);
	if (repeated) throw new Error(`${path}: ${repeated} is listed more than once`);

	return {
		slug,
		locale,
		title,
		date,
		source: fields.source,
		featured: fields.featured === 'true',
		link,
		cover,
		coverage
	};
}
