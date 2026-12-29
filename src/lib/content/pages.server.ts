import type { Locale } from '#lib/i18n/locales.ts';
import { caseFields, isCaseField, type CaseField } from './fields.ts';
import { readLocaleFiles, requireText } from './json.server.ts';
import { pickLocale, requireMatchingTranslations } from './translations.server.ts';

/** Subjects a visitor can pick for an inquiry. A page's contact button passes one on. */
export const contactTopics = [
	'general',
	'edge',
	'studio',
	'command',
	'ai-ops',
	'knowledge',
	'agent',
	'mlops',
	'careers'
] as const;
export type ContactTopic = (typeof contactTopics)[number];

/**
 * One page built from `content/pages/<locale>.json`: a product, a module, a use case or a
 * company page. The file is an object keyed by each page's path after the locale, such as
 * "physical-ai/edge". Every page has the same blocks, in this order: an intro, three steps, an
 * optional closer look, and links to related pages.
 */
export type DetailPage = {
	/** Path after the locale, without slashes at the ends. */
	path: string;
	/** Short name in menus, tabs and links, such as "LAUREN Edge". */
	name: string;
	/** Small label above the title. */
	label: string;
	title: string;
	/** A line under the title, such as "Onboard Mission Autonomy". */
	tagline?: string;
	lead: string;
	/** Set on use cases only. */
	field?: CaseField;
	/** Picture beside the intro, from `content/pages/images/`. Without one a blank frame shows. */
	image?: { src: string; alt: string };
	flow: {
		label: string;
		title: string;
		/** `page` is the path of a page that covers the step in full. */
		steps: { title: string; text: string; page?: string }[];
	};
	/** A closer look under the steps, with a blank frame for a picture that is still to come. */
	detail?: { label: string; title: string; text: string };
	/** The contact button: the inquiry subject it preselects, and its label. */
	contact?: { topic: ContactTopic; label: string };
	/** Paths of the pages linked at the end. */
	related: string[];
};

// Bundled at build time, so nothing reads the file system at runtime.
const files = import.meta.glob<unknown>('/content/pages/*.json', {
	eager: true,
	import: 'default'
});

// Imported as assets, so the build copies each picture and returns its address.
const images = import.meta.glob<string>('/content/pages/images/*.{webp,jpg,png}', {
	eager: true,
	import: 'default'
});

const pagesByLocale = readLocaleFiles(files, readPages);

// The pages, their pictures and their links are the same in every language; only the text differs.
requireMatchingTranslations('content/pages', pagesByLocale, (pages) =>
	pages
		.map((page) =>
			[
				page.path,
				page.field ?? '-',
				page.image?.src ?? '-',
				page.flow.steps.map((step) => step.page ?? '-').join('+'),
				page.detail ? 'detail' : '-',
				page.contact?.topic ?? '-',
				page.related.join('+')
			].join(' ')
		)
		.join('\n')
);

/** Check the shape of one file, so a typo stops the build instead of showing a broken page. */
function readPages(file: string, data: unknown): DetailPage[] {
	return Object.entries((data ?? {}) as Record<string, unknown>).map(([path, value]) =>
		readPage(`${file}: "${path}"`, path, value)
	);
}

function readPage(where: string, path: string, data: unknown): DetailPage {
	if (!/^[a-z0-9-]+(\/[a-z0-9-]+)*$/.test(path)) {
		throw new Error(`${where}: name the page with lowercase letters, digits, hyphens and slashes`);
	}
	const { name, label, title, tagline, lead, field, image, flow, detail, contact, related } =
		(data ?? {}) as Record<string, unknown>;

	if (field !== undefined && !isCaseField(field)) {
		throw new Error(`${where}: "field" is one of ${caseFields.join(', ')}`);
	}
	if (!Array.isArray(related) || related.some((item) => typeof item !== 'string')) {
		throw new Error(`${where}: "related" needs a list of page paths`);
	}

	return {
		path,
		name: requireText(name, `${where}: "name"`),
		label: requireText(label, `${where}: "label"`),
		title: requireText(title, `${where}: "title"`),
		tagline: optionalText(tagline, `${where}: "tagline"`),
		lead: requireText(lead, `${where}: "lead"`),
		field,
		image: image === undefined ? undefined : readImage(`${where}: "image"`, image),
		flow: readFlow(`${where}: "flow"`, flow),
		detail: detail === undefined ? undefined : readDetail(`${where}: "detail"`, detail),
		contact: contact === undefined ? undefined : readContact(`${where}: "contact"`, contact),
		related: related as string[]
	};
}

function optionalText(value: unknown, where: string): string | undefined {
	return value === undefined ? undefined : requireText(value, where);
}

function readImage(where: string, data: unknown): NonNullable<DetailPage['image']> {
	const { file, alt } = (data ?? {}) as Record<string, unknown>;
	const src = typeof file === 'string' ? images[`/content/pages/images/${file}`] : undefined;
	if (!src) throw new Error(`${where} needs a "file", the name of one in content/pages/images/`);
	return { src, alt: requireText(alt, `${where}: "alt"`) };
}

function readFlow(where: string, data: unknown): DetailPage['flow'] {
	const { label, title, steps } = (data ?? {}) as Record<string, unknown>;
	if (!Array.isArray(steps) || steps.length === 0) {
		throw new Error(`${where}: "steps" needs a list of one or more steps`);
	}
	return {
		label: requireText(label, `${where}: "label"`),
		title: requireText(title, `${where}: "title"`),
		steps: steps.map((step: Record<string, unknown>, index) => ({
			title: requireText(step?.title, `${where}: step ${index + 1} "title"`),
			text: requireText(step?.text, `${where}: step ${index + 1} "text"`),
			page: optionalText(step?.page, `${where}: step ${index + 1} "page"`)
		}))
	};
}

function readDetail(where: string, data: unknown): NonNullable<DetailPage['detail']> {
	const { label, title, text } = (data ?? {}) as Record<string, unknown>;
	return {
		label: requireText(label, `${where}: "label"`),
		title: requireText(title, `${where}: "title"`),
		text: requireText(text, `${where}: "text"`)
	};
}

function readContact(where: string, data: unknown): NonNullable<DetailPage['contact']> {
	const { topic, label } = (data ?? {}) as Record<string, unknown>;
	if (!contactTopics.includes(topic as ContactTopic)) {
		throw new Error(`${where}: "topic" is one of ${contactTopics.join(', ')}`);
	}
	return { topic: topic as ContactTopic, label: requireText(label, `${where}: "label"`) };
}

/** Every page in `locale`, in the file's order, falling back to another locale's file. */
export function listPages(locale: Locale): DetailPage[] {
	const pages = pickLocale(pagesByLocale, locale);
	if (!pages) throw new Error('content/pages has no <locale>.json file');
	return pages;
}

/** The page at `path` in `locale`, if the file has one. */
export function findPage(locale: Locale, path: string): DetailPage | undefined {
	return listPages(locale).find((page) => page.path === path);
}

/** The use cases in `locale`, in the file's order. */
export function listCases(locale: Locale): DetailPage[] {
	return listPages(locale).filter((page) => page.field !== undefined);
}
