import { isLocale, type Locale } from '#lib/i18n/locales.ts';

/** One entry of a front matter list: its own `key: value` pairs. */
export type ListEntry = Record<string, string | undefined>;

/** A Markdown file split into its front matter and the text below it. */
export type MarkdownFile = {
	/** Fields written on one line, as `key: value`. */
	fields: Record<string, string | undefined>;
	/** Fields that hold a list, as `key:` followed by indented `- key: value` entries. */
	lists: Record<string, ListEntry[] | undefined>;
	body: string;
};

/** Split a path such as "/content/policies/privacy/ko.md" into its folder name and locale. */
export function readContentPath(path: string): { slug: string; locale: Locale } {
	const [slug, fileName] = path.split('/').slice(-2);
	const locale = fileName.replace(/\.md$/, '');
	if (!isLocale(locale)) throw new Error(`${path}: "${locale}" is not a supported locale`);

	return { slug, locale };
}

/**
 * Read the front matter between `---` lines and keep the Markdown below it. Besides `key: value`
 * lines, a field may hold a list, each entry starting with `-` and its lines indented:
 *
 *     coverage:
 *       - source: Newsis
 *         link: https://example.com/article
 */
export function parseMarkdown(path: string, source: string): MarkdownFile {
	const match = /^---\n([\s\S]*?)\n---\n([\s\S]*)$/.exec(source.replaceAll('\r\n', '\n'));
	if (!match) throw new Error(`${path}: front matter is missing`);

	const fields: MarkdownFile['fields'] = {};
	const lists: MarkdownFile['lists'] = {};
	// The list being read and its last entry, while lines stay indented.
	let list: ListEntry[] | undefined;
	let entry: ListEntry | undefined;

	for (const line of match[1].split('\n')) {
		if (!line.trim()) continue;

		const field = /^(\w+):\s*(.*)$/.exec(line);
		if (field) {
			const [, key, value] = field;
			// A field with nothing after its colon starts a list.
			if (value.trim()) {
				fields[key] = readValue(value);
				list = undefined;
			} else {
				list = lists[key] = [];
			}
			entry = undefined;
			continue;
		}

		// An indented `- key: value` starts an entry, and indented `key: value` lines add to it.
		const item = list ? /^\s+(-\s+)?(\w+):\s*(.*)$/.exec(line) : null;
		if (list && item) {
			const [, dash, key, value] = item;
			if (dash) list.push((entry = {}));
			if (entry) {
				entry[key] = readValue(value);
				continue;
			}
		}

		throw new Error(`${path}: cannot read front matter line "${line}"`);
	}

	return { fields, lists, body: match[2] };
}

/** Values may be wrapped in quotes. */
function readValue(value: string): string {
	return value.trim().replace(/^(["'])(.*)\1$/, '$2');
}
