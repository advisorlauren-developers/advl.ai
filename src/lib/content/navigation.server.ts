import type { Locale } from '#lib/i18n/locales.ts';
import { translate } from '#lib/i18n/translate.ts';
import { caseFields } from './fields.ts';
import { contactTopics, findPage, listCases, type ContactTopic } from './pages.server.ts';

/** A link by its path after the locale, such as "physical-ai/edge". */
export type SiteLink = {
	path: string;
	label: string;
	/** A few words beside the label in the header menu, such as a product's tagline. */
	note?: string;
};

/** One menu of the header, and the pages it opens. */
export type NavGroup = {
	id: string;
	label: string;
	/** A product the whole menu is about, introduced beside its links. */
	intro?: { title: string; text: string };
	links: SiteLink[];
	/** Paths of pages that belong to the menu without being listed in it. */
	also?: string[];
};

/** The row of links under the header of an inner page. */
export type PageNav = {
	/** From the home page down to the page itself. A step without a path is not a link. */
	trail: { label: string; path?: string }[];
	/** The page and those beside it. */
	tabs: (SiteLink & { current: boolean })[];
};

/**
 * Names of the pages that are not in `content/pages/`. Like the menus, they are English in
 * every language.
 */
const fixedLabels: Record<string, string> = {
	'use-cases': 'Use Cases',
	'use-cases/defense': 'Defense',
	'use-cases/energy': 'Energy',
	'use-cases/industrial': 'Industrial',
	milestones: 'Milestones',
	team: 'Team',
	insights: 'Insights',
	publications: 'Publications',
	newsroom: 'Newsroom',
	contact: 'Contact'
};

const physical = ['physical-ai', 'physical-ai/edge', 'physical-ai/studio', 'physical-ai/command'];
const secure = ['secure-ai', 'secure-ai/knowledge', 'secure-ai/agent', 'secure-ai/mlops'];
const company = ['vision', 'milestones', 'team', 'careers'];
const insights = ['insights', 'publications', 'newsroom'];

/** The name of the page at `path`, in `locale` where it has a translation. */
export function pageLabel(locale: Locale, path: string): string {
	const label = findPage(locale, path)?.name ?? fixedLabels[path];
	if (!label) throw new Error(`navigation: no page at "${path}"`);
	return label;
}

function link(locale: Locale, path: string, note?: string): SiteLink {
	return { path, label: pageLabel(locale, path), note: note ?? findPage(locale, path)?.tagline };
}

/** The header's menus, in order. */
export function listNavGroups(locale: Locale): NavGroup[] {
	const aiOps = findPage(locale, 'secure-ai');
	return [
		{
			id: 'physical-ai',
			label: 'Physical AI',
			links: physical.map((path) =>
				link(locale, path, path === 'physical-ai' ? 'Overview' : undefined)
			)
		},
		{
			id: 'secure-ai',
			label: 'Secure AI',
			intro: aiOps && { title: `${aiOps.name} · ${aiOps.tagline ?? ''}`, text: aiOps.lead },
			links: secure.map((path) => link(locale, path))
		},
		{
			id: 'use-cases',
			label: 'Use Cases',
			links: [
				link(locale, 'use-cases', 'Overview'),
				...caseFields.map((field) => link(locale, `use-cases/${field}`))
			],
			also: listCases(locale).map((page) => page.path)
		},
		{
			id: 'company',
			label: 'Company',
			links: [...company, 'insights'].map((path) => link(locale, path)),
			also: insights
		}
	];
}

/** Where the page at `path` sits: the way back up, and the pages beside it. */
export function getPageNav(locale: Locale, path: string): PageNav {
	const home = { label: translate(locale, 'page.home'), path: '' };
	const self = { label: pageLabel(locale, path) };
	const tabs = (paths: string[], labels: Record<string, string> = {}) =>
		paths.map((item) => ({
			path: item,
			label: labels[item] ?? pageLabel(locale, item),
			current: item === path
		}));
	// The top page of a group is the step above its other pages.
	const under = (root: string) =>
		path === root ? [] : [{ label: pageLabel(locale, root), path: root }];

	if (physical.includes(path)) {
		return { trail: [home, ...under('physical-ai'), self], tabs: tabs(physical) };
	}
	if (secure.includes(path)) {
		return { trail: [home, ...under('secure-ai'), self], tabs: tabs(secure) };
	}
	if (path === 'use-cases' || path.startsWith('use-cases/')) {
		const isCase = findPage(locale, path) !== undefined;
		const lists = ['use-cases', ...caseFields.map((field) => `use-cases/${field}`)];
		return {
			trail: [home, ...under('use-cases'), self],
			// A use case shows the other cases; a list shows the industries to narrow it by.
			tabs: isCase
				? tabs(listCases(locale).map((page) => page.path))
				: tabs(lists, { 'use-cases': translate(locale, 'cases.all') })
		};
	}
	if (insights.includes(path)) {
		return { trail: [home, ...under('insights'), self], tabs: tabs(insights) };
	}
	if (company.includes(path)) {
		// The company pages have no page above them, so the group's name is plain text.
		return { trail: [home, { label: 'Company' }, self], tabs: tabs(company) };
	}
	return { trail: [home, self], tabs: [] };
}

/** The subjects of the inquiry form with their names in `locale`. */
export function listContactTopics(locale: Locale): { id: ContactTopic; label: string }[] {
	const pages: Partial<Record<ContactTopic, string>> = {
		edge: 'physical-ai/edge',
		studio: 'physical-ai/studio',
		command: 'physical-ai/command',
		'ai-ops': 'secure-ai',
		knowledge: 'secure-ai/knowledge',
		agent: 'secure-ai/agent',
		mlops: 'secure-ai/mlops'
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
	return ['physical-ai', 'secure-ai', 'use-cases', 'vision', 'insights', 'contact'].map((path) => ({
		path,
		label: pageLabel(locale, path)
	}));
}
