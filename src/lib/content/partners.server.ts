import { locales, type Locale } from '#lib/i18n/locales.ts';
import { requireText } from './json.server.ts';

/** A logo ready for `LogoMarquee`, with the organization's name as its alt text. */
export type PartnerLogo = { src: string; width: number; height: number; alt: string };

/** An organization in `content/partners/partners.json`. */
type Organization = {
	/** Name in each language, read out as the logo's alt text. Brand names are often the same. */
	name: Record<Locale, string>;
	src: string;
	/** The logo file's size in pixels. Each file is trimmed to the mark. */
	width: number;
	height: number;
};

const path = 'content/partners/partners.json';

// Bundled at build time, so nothing reads the file system at runtime.
const files = import.meta.glob<unknown>('/content/partners/partners.json', {
	eager: true,
	import: 'default'
});

// Imported as assets, so the build copies each logo and returns its address.
const logoFiles = import.meta.glob<string>('/content/partners/logos/*.{webp,png,svg}', {
	eager: true,
	import: 'default'
});

const groups = readGroups(files['/content/partners/partners.json']);

/**
 * Check the shape of the file, so a typo stops the build instead of showing a broken page.
 * It holds two lists, each in the order the logos appear: `backers` (investors and
 * accelerators) and `partners`. Both follow the company overview slide of the 2026 overseas
 * expansion deck.
 */
function readGroups(data: unknown) {
	const { backers, partners } = (data ?? {}) as Record<string, unknown>;
	return { backers: readGroup(backers, 'backers'), partners: readGroup(partners, 'partners') };
}

function readGroup(list: unknown, group: string): Organization[] {
	if (!Array.isArray(list)) throw new Error(`${path}: "${group}" needs a list of organizations`);

	return list.map((item: Record<string, unknown>, index) => {
		const where = `${path}: ${group} item ${index + 1}`;
		const { name, logo, width, height } = item;
		const names = (name ?? {}) as Record<string, unknown>;

		const src = typeof logo === 'string' ? logoFiles[`/content/partners/logos/${logo}`] : undefined;
		if (!src) {
			throw new Error(`${where} needs a "logo", the name of a file in content/partners/logos/`);
		}
		if (!isPixelSize(width) || !isPixelSize(height)) {
			throw new Error(`${where} needs the logo's "width" and "height" in pixels`);
		}

		return {
			name: Object.fromEntries(
				locales.map((locale) => [locale, requireText(names[locale], `${where}: "name.${locale}"`)])
			) as Record<Locale, string>,
			src,
			width,
			height
		};
	});
}

function isPixelSize(value: unknown): value is number {
	return Number.isInteger(value) && (value as number) > 0;
}

/** One row of backers and one of partners, with names in `locale`. */
export function listPartnerRows(locale: Locale): PartnerLogo[][] {
	return [groups.backers, groups.partners].map((group) =>
		group.map(({ name, ...logo }) => ({ ...logo, alt: name[locale] }))
	);
}
