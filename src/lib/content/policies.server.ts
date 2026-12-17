import { Marked, TextRenderer } from 'marked';
import type { Locale } from '#lib/i18n/locales.ts';
import { parseMarkdown, readContentPath } from './markdown.server.ts';
import { pickLocale, requireMatchingTranslations } from './translations.server.ts';

/**
 * A policy, such as the privacy policy, in one language, from
 * `content/policies/<slug>/<locale>.md`: front matter, then Markdown with `## ` sections.
 */
export type Policy = {
	/** Folder name, used in the address: `/policies/privacy/`. */
	slug: string;
	/** Language of the text. Differs from the requested locale after a fallback. */
	locale: Locale;
	title: string;
	/** Date the policy takes effect, such as "2025-09-05". */
	date?: string;
	summary?: string;
	html: string;
	/** Second-level headings, in order, for a table of contents. */
	headings: { id: string; text: string }[];
};

// Bundled at build time, so nothing reads the file system at runtime.
const files = import.meta.glob<string>('/content/policies/*/*.md', {
	eager: true,
	query: '?raw',
	import: 'default'
});

/** Every translation of each policy, keyed by folder name. */
const policies = new Map<string, Partial<Record<Locale, Policy>>>();

for (const [path, source] of Object.entries(files)) {
	const { slug, locale } = readContentPath(path);
	policies.set(slug, { ...policies.get(slug), [locale]: parsePolicy(path, slug, locale, source) });
}

// Translations share the date and the number of sections, so a section left out stops the build.
for (const [slug, translations] of policies) {
	requireMatchingTranslations(
		`content/policies/${slug}`,
		translations,
		({ date, headings }) => `date ${date ?? '-'}, ${headings.length} sections`
	);
}

/** Check the front matter fields and render the Markdown text. */
function parsePolicy(path: string, slug: string, locale: Locale, source: string): Policy {
	const { fields, body } = parseMarkdown(path, source);

	const { title, date, summary } = fields;
	if (!title) throw new Error(`${path}: front matter needs a title`);
	if (date && Number.isNaN(Date.parse(date))) throw new Error(`${path}: "${date}" is not a date`);

	// Give each second-level heading an id and collect it for the table of contents.
	const headings: Policy['headings'] = [];
	const html = new Marked({
		renderer: {
			heading({ tokens, depth }) {
				// Other levels keep the default output.
				if (depth !== 2) return false;
				const id = `section-${headings.length + 1}`;
				headings.push({ id, text: this.parser.parseInline(tokens, new TextRenderer()) });
				return `<h2 id="${id}">${this.parser.parseInline(tokens)}</h2>\n`;
			}
		}
	}).parse(body, { async: false });

	return { slug, locale, title, date, summary, html, headings };
}

/** Folder names of every policy, one page each. */
export function listPolicySlugs(): string[] {
	return [...policies.keys()];
}

/** A policy in `locale`, or in a fallback locale when it is not translated yet. */
export function getPolicy(slug: string, locale: Locale): Policy | undefined {
	const translations = policies.get(slug);
	return translations && pickLocale(translations, locale);
}
