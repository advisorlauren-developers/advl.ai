import type { Locale } from '#lib/i18n/locales.ts';
import { parseMarkdown, readContentPath } from './markdown.server.ts';
import { pickLocale, requireMatchingTranslations } from './translations.server.ts';

/** A site that keeps people's profiles. Its name is also the front matter field for the address. */
export type ProfileSite = 'linkedin' | 'scholar';

/** The order the profile links show in. */
const profileSites: ProfileSite[] = ['linkedin', 'scholar'];

/**
 * One leader on the team page, from `content/leadership/<slug>/`.
 * Each folder holds `photo.jpg` and an `<locale>.md` file per language. Below the front matter, a
 * one-line summary of the person, then their career as a `- ` list.
 */
export type Leader = {
	slug: string;
	/** Language of the name and role. Differs from the requested locale after a fallback. */
	locale: Locale;
	name: string;
	role: string;
	/** One line that sums the person up, such as "Two IPOs, AI product development expert". */
	summary?: string;
	/** Short points on the person's career, such as a past employer or a degree. */
	points: string[];
	/** The person's profiles on other sites, such as LinkedIn and Google Scholar. */
	profiles: { site: ProfileSite; href: string }[];
	/** Address of the built photo. */
	photo: string;
};

// Bundled at build time, so nothing reads the file system at runtime.
const files = import.meta.glob<string>('/content/leadership/*/*.md', {
	eager: true,
	query: '?raw',
	import: 'default'
});

// Imported as assets, so the build copies each photo and returns its address.
const photos = import.meta.glob<string>('/content/leadership/*/photo.jpg', {
	eager: true,
	import: 'default'
});

/** Every translation of each person, keyed by folder name, with the position to list them in. */
const people = new Map<string, Partial<Record<Locale, { order: number; leader: Leader }>>>();

for (const [path, source] of Object.entries(files)) {
	const { slug, locale } = readContentPath(path);
	const { fields, body } = parseMarkdown(path, source);

	const { name, role } = fields;
	if (!name || !role) throw new Error(`${path}: front matter needs a name and a role`);

	const profiles = profileSites.flatMap((site) => {
		const href = fields[site];
		return href ? [{ site, href }] : [];
	});

	const order = Number(fields.order);
	if (!Number.isInteger(order)) throw new Error(`${path}: front matter needs a whole number order`);

	const photo = photos[`/content/leadership/${slug}/photo.jpg`];
	if (!photo) throw new Error(`${path}: photo.jpg is missing next to it`);

	const leader = { slug, locale, name, role, ...readBio(path, body), profiles, photo };
	people.set(slug, { ...people.get(slug), [locale]: { order, leader } });
}

// Only the text may differ between translations, so the order, a profile address or a point
// changed in one file alone stops the build.
for (const [slug, translations] of people) {
	requireMatchingTranslations(
		`content/leadership/${slug}`,
		translations,
		({ order, leader }) =>
			`order ${order}, profiles ${leader.profiles.map(({ href }) => href).join(' ') || '-'}, ` +
			`${leader.points.length} points`
	);
}

/** Read the summary line and the `- ` points below the front matter. */
function readBio(path: string, body: string): Pick<Leader, 'summary' | 'points'> {
	const summaryLines: string[] = [];
	const points: string[] = [];

	for (const line of body.split('\n').map((line) => line.trim())) {
		if (!line) continue;
		if (line.startsWith('- ')) {
			points.push(line.slice(2).trim());
		} else if (points.length > 0) {
			throw new Error(`${path}: write the summary above the "- " points, not below them`);
		} else {
			// The summary may be wrapped over several lines in the file; it shows as one line.
			summaryLines.push(line);
		}
	}

	return { summary: summaryLines.join(' ') || undefined, points };
}

/** List everyone in `locale`, using a fallback locale for anyone not translated yet. */
export function listLeaders(locale: Locale): Leader[] {
	return [...people.values()]
		.map((translations) => pickLocale(translations, locale))
		.filter((translation) => translation !== undefined)
		.sort((a, b) => a.order - b.order)
		.map(({ leader }) => leader);
}
