import type { Locale } from '#lib/i18n/locales.ts';
import { newestFirst, readDate } from './dates.server.ts';
import { parseMarkdown, readContentPath } from './markdown.server.ts';
import { pickLocale, requireMatchingTranslations } from './translations.server.ts';

/** A paper published in a journal, or presented at a conference. */
export type PublicationKind = 'journal' | 'conference';

/** Background of a paper's drawn cover. */
export type CoverTone = 'dark' | 'light' | 'accent';

/**
 * One paper on the publications page, from `content/publications/<slug>/`. It links to the paper
 * or to the program that lists it. Each folder holds an `<locale>.md` file per language.
 */
export type Publication = {
	slug: string;
	/** Language of the text. Differs from the requested locale after a fallback. */
	locale: Locale;
	title: string;
	/** "2026-09", or only "2025" when the month is not known. */
	date: string;
	kind: PublicationKind;
	/** The journal, with its volume and pages, or the conference. */
	venue: string;
	/** Authors, such as "Minsung Han, Jiil Park". */
	authors?: string;
	/** Address of the paper. */
	link: string;
	/** Short words on the drawn cover, such as "Synthetic Data". */
	topic: string;
	tone: CoverTone;
};

const kinds: PublicationKind[] = ['journal', 'conference'];
const tones: CoverTone[] = ['dark', 'light', 'accent'];

// Bundled at build time, so nothing reads the file system at runtime.
const files = import.meta.glob<string>('/content/publications/*/*.md', {
	eager: true,
	query: '?raw',
	import: 'default'
});

/** Every translation of each paper, keyed by folder name. */
const papers = new Map<string, Partial<Record<Locale, Publication>>>();

for (const [path, source] of Object.entries(files)) {
	const { slug, locale } = readContentPath(path);
	papers.set(slug, { ...papers.get(slug), [locale]: parsePaper(path, slug, locale, source) });
}

// Only the words (title, venue, authors and cover topic) may differ between translations, so a
// date, link or setting changed in one file alone stops the build.
for (const [slug, translations] of papers) {
	requireMatchingTranslations(`content/publications/${slug}`, translations, (paper) =>
		[`date ${paper.date}`, `kind ${paper.kind}`, `link ${paper.link}`, `tone ${paper.tone}`].join(
			', '
		)
	);
}

/** List every paper in `locale`, newest first, using a fallback locale for any not translated yet. */
export function listPublications(locale: Locale): Publication[] {
	return [...papers.values()]
		.map((translations) => pickLocale(translations, locale))
		.filter((paper) => paper !== undefined)
		.sort(newestFirst);
}

/** Check the front matter fields. */
function parsePaper(path: string, slug: string, locale: Locale, source: string): Publication {
	const { fields } = parseMarkdown(path, source);

	const { title, venue, link, topic, authors } = fields;
	if (!title || !venue || !link || !topic) {
		throw new Error(`${path}: front matter needs a title, a venue, a link and a cover topic`);
	}
	const date = readDate(path, fields.date);

	const kind = fields.kind as PublicationKind;
	if (!kinds.includes(kind)) throw new Error(`${path}: kind must be one of ${kinds.join(', ')}`);

	const tone = (fields.tone ?? 'dark') as CoverTone;
	if (!tones.includes(tone)) throw new Error(`${path}: tone must be one of ${tones.join(', ')}`);

	return { slug, locale, title, date, kind, venue, authors, link, topic, tone };
}
