import { Lexer, Parser, TextRenderer, type Token } from 'marked';
import type { Locale } from '#lib/i18n/locales.ts';
import { parseMarkdown, readContentPath } from './markdown.server.ts';
import { pickLocale, requireMatchingTranslations } from './translations.server.ts';

/** A titled list in a product's section, such as its key features. */
export type ProductGroup = {
	title: string;
	items: { title: string; text: string }[];
};

/**
 * One product on the products page, from `content/products/<id>/`.
 * Each folder holds `image.webp`, `tile.webp` for the home page and an `<locale>.md` file per
 * language: front matter, one or more intro paragraphs, then `## ` groups of `### ` points with a
 * paragraph each.
 */
export type Product = {
	/** Folder name, used as the anchor on the products page. */
	id: string;
	/** Field the product belongs to, such as "Perception". */
	area: string;
	name: string;
	/** A short line under the name, such as "Proof of concept". Optional. */
	status?: string;
	/** Intro paragraphs. They sit with no gap between them, so a new one reads as a line break. */
	intro: string[];
	/** Every image is cropped to 3:2. */
	image: { src: string; alt: string };
	groups: ProductGroup[];
};

/**
 * A product as a photo tile on the home page, from the `tile…` front matter fields and
 * `tile.webp`. Tiles are numbered in the order the products are listed.
 */
export type ProductTile = {
	/** Folder name of the product, used as the anchor on the products page. */
	id: string;
	/** Short tag after the tile's number, such as "Product" or "R&D". */
	tag: string;
	title: string;
	subtitle: string;
	/** Address of the built photo. The title names the tile, so the photo needs no alt text. */
	image: string;
	/** The part of the photo to keep in view when the tile crops it, like CSS object-position. */
	imagePosition?: string;
};

// Bundled at build time, so nothing reads the file system at runtime.
const files = import.meta.glob<string>('/content/products/*/*.md', {
	eager: true,
	query: '?raw',
	import: 'default'
});

// Imported as assets, so the build copies each image and returns its address.
const images = import.meta.glob<string>('/content/products/*/{image,tile}.webp', {
	eager: true,
	import: 'default'
});

/** One translation of a product, with the position to list it in. */
type Translation = { order: number; product: Product; tile: ProductTile };

/** Every translation of each product, keyed by folder name. */
const catalog = new Map<string, Partial<Record<Locale, Translation>>>();

for (const [path, source] of Object.entries(files)) {
	const { slug, locale } = readContentPath(path);
	if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) {
		throw new Error(`${path}: name the folder with lowercase letters, digits and hyphens`);
	}

	const { fields, body } = parseMarkdown(path, source);
	const { name, area, status, imageAlt } = fields;
	if (!name || !area || !imageAlt) {
		throw new Error(`${path}: front matter needs a name, an area and an imageAlt`);
	}

	const order = Number(fields.order);
	if (!Number.isInteger(order)) throw new Error(`${path}: front matter needs a whole number order`);

	const src = images[`/content/products/${slug}/image.webp`];
	if (!src) throw new Error(`${path}: image.webp is missing next to it`);

	const { tileTag, tileTitle, tileSubtitle, tilePosition } = fields;
	if (!tileTag || !tileTitle || !tileSubtitle) {
		throw new Error(
			`${path}: front matter needs a tileTag, a tileTitle and a tileSubtitle for the home page`
		);
	}
	const tileImage = images[`/content/products/${slug}/tile.webp`];
	if (!tileImage) throw new Error(`${path}: tile.webp, the home page photo, is missing next to it`);

	const product: Product = {
		id: slug,
		area,
		name,
		status: status || undefined,
		image: { src, alt: imageAlt },
		...readBody(path, body)
	};
	const tile: ProductTile = {
		id: slug,
		tag: tileTag,
		title: tileTitle,
		subtitle: tileSubtitle,
		image: tileImage,
		imagePosition: tilePosition || undefined
	};

	catalog.set(slug, { ...catalog.get(slug), [locale]: { order, product, tile } });
}

// Translations share the order, the tile's crop and the number of points, so a point left out
// stops the build.
for (const [slug, translations] of catalog) {
	requireMatchingTranslations(
		`content/products/${slug}`,
		translations,
		({ order, product, tile }) =>
			`order ${order}, tile position ${tile.imagePosition ?? '-'}, ` +
			`${product.groups.map((group) => group.items.length).join('+')} points`
	);
}

/** Read the intro and the groups of points below the front matter. */
function readBody(path: string, body: string): Pick<Product, 'intro' | 'groups'> {
	const intro: string[] = [];
	const groups: ProductGroup[] = [];

	for (const token of Lexer.lex(body)) {
		if (token.type === 'space') continue;
		const group = groups.at(-1);
		const point = group?.items.at(-1);

		if (token.type === 'heading' && token.depth === 2) {
			groups.push({ title: plainText(token), items: [] });
		} else if (token.type === 'heading' && token.depth === 3) {
			if (!group) throw new Error(`${path}: "### ${token.text}" needs a "## " group above it`);
			group.items.push({ title: plainText(token), text: '' });
		} else if (token.type === 'paragraph' && !group) {
			intro.push(plainText(token));
		} else if (token.type === 'paragraph' && point && !point.text) {
			point.text = plainText(token);
		} else {
			throw new Error(
				`${path}: cannot place "${token.raw.trim().slice(0, 40)}". ` +
					'Write the intro paragraphs, then "## " groups of "### " points with one paragraph each.'
			);
		}
	}

	if (intro.length === 0)
		throw new Error(`${path}: an intro paragraph is missing above the first group`);
	for (const { title, items } of groups) {
		if (items.length === 0) throw new Error(`${path}: "## ${title}" needs "### " points`);
		const empty = items.find((item) => !item.text);
		if (empty) throw new Error(`${path}: "### ${empty.title}" needs a paragraph`);
	}
	return { intro, groups };
}

/** The text of a heading or paragraph. Formatting such as bold or links is dropped. */
function plainText(token: Token): string {
	const tokens = 'tokens' in token && token.tokens ? token.tokens : [];
	return new Parser()
		.parseInline(tokens, new TextRenderer())
		.replace(/\s*\n\s*/g, ' ')
		.trim();
}

/** Each product's translation in `locale`, in order, using a fallback locale for any not translated yet. */
function listTranslations(locale: Locale): Translation[] {
	return [...catalog.values()]
		.map((translations) => pickLocale(translations, locale))
		.filter((translation) => translation !== undefined)
		.sort((a, b) => a.order - b.order);
}

/** Every product in `locale`, in order. */
export function listProducts(locale: Locale): Product[] {
	return listTranslations(locale).map(({ product }) => product);
}

/** The home page tile of every product in `locale`, in the same order. */
export function listProductTiles(locale: Locale): ProductTile[] {
	return listTranslations(locale).map(({ tile }) => tile);
}
