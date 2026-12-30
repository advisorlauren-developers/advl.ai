import type { Locale } from '#lib/i18n/locales.ts';
import { translate } from '#lib/i18n/translate.ts';
import { contactTopics, findPage, type ContactTopic } from './pages.server.ts';
import { listUseCases } from './use-cases.server.ts';

/**
 * A link by its path: a page such as "physical-ai", or a part of one such as "physical-ai/edge".
 * `pageAddress` turns the path into an address.
 */
export type SiteLink = {
	path: string;
	label: string;
	/** A few words beside the label in the header menu, such as a product's tagline. */
	note?: string;
};

/** One menu of the header: its name leads to a page, and its links to that page's sections. */
export type NavGroup = {
	id: string;
	label: string;
	/** Path of the menu's page. */
	path: string;
	links: SiteLink[];
};

/** One entry of the header's bar: a menu, or a plain link to a page. */
export type NavItem = NavGroup | SiteLink;

/**
 * Names of the pages and parts that are not in `content/pages/`. Like the menus, they are
 * English in every language.
 */
const fixedLabels: Record<string, string> = {
	'use-cases': 'Use Cases',
	company: 'Company',
	'company/milestones': 'Milestones',
	insights: 'Insights',
	contact: 'Contact'
};

const physical = ['physical-ai/edge', 'physical-ai/studio', 'physical-ai/command'];
const secure = ['secure-ai/extract', 'secure-ai/flow', 'secure-ai/mlops'];
const company = ['company/vision', 'company/milestones', 'company/team', 'company/careers'];

/** The path of a task on the use cases page, where it is a section. */
const useCasePath = (id: string) => `use-cases/${id}`;

/** The name of the page or part at `path`, in `locale` where it has a translation. */
export function pageLabel(locale: Locale, path: string): string {
	const label =
		findPage(locale, path)?.name ??
		listUseCases(locale).find((item) => useCasePath(item.id) === path)?.title ??
		fixedLabels[path];
	if (!label) throw new Error(`navigation: no page at "${path}"`);
	return label;
}

function link(locale: Locale, path: string, note?: string): SiteLink {
	return { path, label: pageLabel(locale, path), note: note ?? findPage(locale, path)?.tagline };
}

/** The header's bar, in order. */
export function listNavItems(locale: Locale): NavItem[] {
	/** The menu of the page at `path`, listing its sections. */
	const menu = (path: string, links: SiteLink[]): NavGroup => ({
		id: path,
		label: pageLabel(locale, path),
		path,
		links
	});
	return [
		// The products, each with its tagline.
		menu(
			'physical-ai',
			physical.map((path) => link(locale, path))
		),
		menu(
			'secure-ai',
			secure.map((path) => link(locale, path))
		),
		// The tasks, each with the example it was met in.
		menu(
			'use-cases',
			listUseCases(locale).map((item) => link(locale, useCasePath(item.id), item.example.title))
		),
		link(locale, 'insights'),
		menu(
			'company',
			company.map((path) => link(locale, path))
		),
		link(locale, 'contact')
	];
}

/** The subjects of the inquiry form with their names in `locale`. */
export function listContactTopics(locale: Locale): { id: ContactTopic; label: string }[] {
	const pages: Partial<Record<ContactTopic, string>> = {
		edge: 'physical-ai/edge',
		studio: 'physical-ai/studio',
		command: 'physical-ai/command',
		extract: 'secure-ai/extract',
		flow: 'secure-ai/flow',
		mlops: 'secure-ai/mlops',
		'secure-ai': 'secure-ai'
	};
	return contactTopics.map((id) => {
		const path = pages[id];
		if (path) return { id, label: pageLabel(locale, path) };
		return {
			id,
			label: translate(locale, id === 'careers' ? 'contact.topic.careers' : 'contact.topic.general')
		};
	});
}

/** The pages the footer lists: one way into each part of the site. */
export function listFooterLinks(locale: Locale): SiteLink[] {
	return ['physical-ai', 'secure-ai', 'use-cases', 'insights', 'company', 'contact'].map(
		(path) => ({
			path,
			label: pageLabel(locale, path)
		})
	);
}
