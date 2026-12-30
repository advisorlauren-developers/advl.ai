import type { Locale } from '#lib/i18n/locales.ts';
import { readLocaleFiles, requireText } from './json.server.ts';
import { pickLocale, requireMatchingTranslations } from './translations.server.ts';

/** Subjects a visitor can pick for an inquiry. A page's contact button passes one on. */
export const contactTopics = [
	'general',
	'edge',
	'studio',
	'command',
	'extract',
	'flow',
	'mlops',
	'secure-ai',
	'careers'
] as const;
export type ContactTopic = (typeof contactTopics)[number];

/**
 * One entry of `content/pages/<locale>.json`: a product, a case study or a company page. The
 * file is an object keyed by path. A path of one step, such as "physical-ai", is a page at that
 * address. A path of two steps, such as "physical-ai/edge", is a part of the page
 * at its first step: it has no address of its own and shows in full as a section of that page.
 * Every entry has the same blocks, in this order: an intro, optional steps and an optional
 * closer look.
 */
export type DetailPage = {
	/** One or two steps, without slashes at the ends. */
	path: string;
	/** Short name in menus and links, such as "LAUREN Edge". It heads a part's section. */
	name: string;
	/** Small label above the title, or above a part's name. */
	label: string;
	/** A page's heading. A part shows it under its name, unless the two are the same. */
	title: string;
	/** A line under the title, such as "Onboard Mission Autonomy". */
	tagline?: string;
	lead: string;
	/** Picture beside the intro, from `content/pages/images/`. Without one a blank frame shows. */
	image?: { src: string; alt: string };
	/** The steps. A page that only introduces its parts has none. */
	flow?: {
		/** Small label above the block's title. A page shows it; a part has none. */
		label?: string;
		/** Left out where the steps follow the intro directly, as in a section of the company page. */
		title?: string;
		/** `page` is the path of a page or part that covers the step in full. */
		steps: { title: string; text: string; page?: string }[];
	};
	/** A closer look. A page closes on it, after its parts; a part shows it under its steps. */
	detail?: { label?: string; title: string; text: string };
	/** A contact button, as under careers: the inquiry subject it preselects, and its label. */
	contact?: { topic: ContactTopic; label: string };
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
				page.image?.src ?? '-',
				page.flow?.steps.map((step) => step.page ?? '-').join('+') ?? '-',
				page.detail ? 'detail' : '-',
				page.contact?.topic ?? '-'
			].join(' ')
		)
		.join('\n')
);

/** Check the shape of one file, so a typo stops the build instead of showing a broken page. */
function readPages(file: string, data: unknown): DetailPage[] {
	const pages = Object.entries((data ?? {}) as Record<string, unknown>).map(([path, value]) =>
		readPage(`${file}: "${path}"`, path, value)
	);

	// A step may link to the entry that covers it in full, which has to be in the file.
	const paths = new Set(pages.map((page) => page.path));
	for (const page of pages) {
		const missing = page.flow?.steps.find((step) => step.page && !paths.has(step.page));
		if (missing) throw new Error(`${file}: "${page.path}" links a step to "${missing.page}"`);
	}
	return pages;
}

function readPage(where: string, path: string, data: unknown): DetailPage {
	if (!/^[a-z0-9-]+(\/[a-z0-9-]+)?$/.test(path)) {
		throw new Error(
			`${where}: name a page, or a part as "page/part", with lowercase letters, digits and hyphens`
		);
	}
	const { name, label, title, tagline, lead, image, flow, detail, contact } = (data ??
		{}) as Record<string, unknown>;

	return {
		path,
		name: requireText(name, `${where}: "name"`),
		label: requireText(label, `${where}: "label"`),
		title: requireText(title, `${where}: "title"`),
		tagline: optionalText(tagline, `${where}: "tagline"`),
		lead: requireText(lead, `${where}: "lead"`),
		image: image === undefined ? undefined : readImage(`${where}: "image"`, image),
		flow: flow === undefined ? undefined : readFlow(`${where}: "flow"`, flow),
		detail: detail === undefined ? undefined : readDetail(`${where}: "detail"`, detail),
		contact: contact === undefined ? undefined : readContact(`${where}: "contact"`, contact)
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

function readFlow(where: string, data: unknown): NonNullable<DetailPage['flow']> {
	const { label, title, steps } = (data ?? {}) as Record<string, unknown>;
	if (!Array.isArray(steps) || steps.length === 0) {
		throw new Error(`${where}: "steps" needs a list of one or more steps`);
	}
	return {
		label: optionalText(label, `${where}: "label"`),
		title: optionalText(title, `${where}: "title"`),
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
		label: optionalText(label, `${where}: "label"`),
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

/** Every page and part in `locale`, in the file's order, falling back to another locale's file. */
export function listPages(locale: Locale): DetailPage[] {
	const pages = pickLocale(pagesByLocale, locale);
	if (!pages) throw new Error('content/pages has no <locale>.json file');
	return pages;
}

/** The page or part at `path` in `locale`, if the file has one. */
export function findPage(locale: Locale, path: string): DetailPage | undefined {
	return listPages(locale).find((page) => page.path === path);
}

/** The parts of the page at `path` in `locale`, in the file's order. */
export function listParts(locale: Locale, path: string): DetailPage[] {
	return listPages(locale).filter((page) => page.path.startsWith(`${path}/`));
}
