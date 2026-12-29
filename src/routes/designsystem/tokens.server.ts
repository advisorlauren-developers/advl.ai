/**
 * Design tokens read from the site's own CSS at build time, so the design system page lists every
 * token with the value the site uses. A comment inside a token block names the group of tokens
 * under it, written as "Title. Note.", such as "Control heights. The smallest is also ...".
 */
import paletteCss from '#lib/styles/primitives/palette.css?raw';
import sizeCss from '#lib/styles/primitives/size.css?raw';
import typographyCss from '#lib/styles/primitives/typography.css?raw';
import themeCss from '#lib/styles/theme.css?raw';

export type Token = {
	/** The custom property, such as "--space-md". */
	name: string;
	/** As written in the CSS, such as "16px" or "clamp(16px, 1.3vw, 22px)". */
	value: string;
	/** Values that replace it on narrower screens, widest first. */
	narrow: { width: string; value: string }[];
};

export type TokenGroup = { title: string; note: string; tokens: Token[] };

/** A theme token with its value in each theme, and the raw color it comes to. */
export type SemanticToken = {
	name: string;
	note: string;
	light: { value: string; color: string };
	dark: { value: string; color: string };
};

export type SemanticGroup = { title: string; tokens: SemanticToken[] };

type Declaration = { name: string; value: string; comment?: string };

// A comment, or a `--name: value;` declaration whose value may run over several lines.
const itemPattern = /\/\*([\s\S]*?)\*\/|(--[\w-]+)\s*:\s*([^;]+);/g;

const tidy = (text: string) => text.replace(/\s+/g, ' ').trim();

/** The declarations of the first block that opens with `selector`, each with the comment above it. */
function readBlock(css: string, selector: string, file: string): Declaration[] {
	const start = css.indexOf(`${selector} {`);
	if (start < 0) throw new Error(`${file}: the design system page needs a "${selector}" block`);
	const body = css.slice(start, css.indexOf('}', start));
	const declarations: Declaration[] = [];
	let comment: string | undefined;
	for (const [, note, name, value] of body.matchAll(itemPattern)) {
		if (note !== undefined) {
			comment = tidy(note);
		} else {
			declarations.push({ name, value: tidy(value), comment });
			comment = undefined;
		}
	}
	return declarations;
}

/** Values set again inside `@media (max-width: ...)` blocks, by token. */
function readNarrow(css: string): Map<string, Token['narrow']> {
	const narrow = new Map<string, Token['narrow']>();
	for (const [, width, body] of css.matchAll(
		/@media \(max-width: (\d+px)\) \{\s*:root \{([^}]*)\}/g
	)) {
		for (const { name, value } of readBlock(`:root {${body}}`, ':root', 'media block')) {
			narrow.set(name, [...(narrow.get(name) ?? []), { width, value }]);
		}
	}
	return narrow;
}

/** Tokens of a primitives file, in groups named by the comments between them. */
function readPrimitives(css: string, file: string): TokenGroup[] {
	const narrow = readNarrow(css);
	const groups: TokenGroup[] = [];
	for (const { name, value, comment } of readBlock(css, ':root', file)) {
		if (comment || groups.length === 0) {
			const [title, ...note] = (comment ?? 'Tokens').replace(/\.$/, '').split('. ');
			groups.push({ title, note: note.join('. '), tokens: [] });
		}
		groups.at(-1)?.tokens.push({ name, value, narrow: narrow.get(name) ?? [] });
	}
	return groups;
}

/** Theme tokens grouped by what they color; the shadows are shown with the shapes. */
const semanticGroups = [
	{ title: 'Surfaces', prefix: '--bg' },
	{ title: 'Text', prefix: '--fg' },
	{ title: 'Borders', prefix: '--border' },
	{ title: 'Accent', prefix: '--accent' },
	{ title: 'Focus', prefix: '--focus' },
	{ title: 'Shadows', prefix: '--shadow' }
];

function readTheme(palette: TokenGroup[]): SemanticGroup[] {
	const colors = new Map(palette.flatMap((group) => group.tokens).map((t) => [t.name, t.value]));
	// A palette reference, such as var(--gray-900), comes to that color.
	const toColor = (value: string) =>
		value.replace(/var\((--[\w-]+)\)/g, (reference, name: string) => colors.get(name) ?? reference);

	const file = 'theme.css';
	const dark = new Map(
		readBlock(themeCss, "[data-theme='dark']", file).map(({ name, value }) => [name, value])
	);
	const groups = semanticGroups.map(({ title }) => ({ title, tokens: [] as SemanticToken[] }));
	const other: SemanticGroup = { title: 'Other', tokens: [] };

	for (const { name, value, comment } of readBlock(themeCss, "[data-theme='light']", file)) {
		// The dark theme only sets the tokens that change.
		const darkValue = dark.get(name) ?? value;
		const index = semanticGroups.findIndex(({ prefix }) => name.startsWith(prefix));
		(groups[index] ?? other).tokens.push({
			name,
			note: comment ?? '',
			light: { value, color: toColor(value) },
			dark: { value: darkValue, color: toColor(darkValue) }
		});
	}
	return [...groups, other].filter((group) => group.tokens.length > 0);
}

/** The breakpoints listed in the comment at the top of size.css, such as "940px  header links ...". */
function readBreakpoints(): { width: string; note: string }[] {
	const header = sizeCss.slice(0, sizeCss.indexOf('*/'));
	return [...header.matchAll(/^\s*\*\s+(\d+px)\s+(.+)$/gm)].map(([, width, note]) => ({
		width,
		note: note.trim()
	}));
}

export function readTokens() {
	const palette = readPrimitives(paletteCss, 'palette.css');
	return {
		palette,
		theme: readTheme(palette),
		size: readPrimitives(sizeCss, 'size.css'),
		typography: readPrimitives(typographyCss, 'typography.css'),
		breakpoints: readBreakpoints()
	};
}
