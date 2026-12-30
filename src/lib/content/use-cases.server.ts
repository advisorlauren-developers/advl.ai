import type { Locale } from '#lib/i18n/locales.ts';
import { readLocaleFiles, requireText } from './json.server.ts';
import { pickLocale, requireMatchingTranslations } from './translations.server.ts';

/**
 * One task on the use cases page, from `content/use-cases/<locale>.json`: the question a
 * customer brings, how we approach it, and an example with the limits of what it showed. The
 * file is a list, in the order of the page and the header's menu. Each task is a section of
 * the page, at "use-cases/#<id>".
 */
export type UseCase = {
	/** Names the section, in lowercase letters, digits and hyphens. */
	id: string;
	/** Path of the page whose products the task draws on: "physical-ai" or "secure-ai". */
	area: string;
	title: string;
	question: string;
	text: string;
	/** Where we met the task, and what that example did and did not cover. */
	example: { title: string; text: string };
	/** Paths of the products to talk to us about for this task. */
	products: string[];
	/** Path of a case study that reports the example in full, further down the page. */
	study?: string;
};

// Bundled at build time, so nothing reads the file system at runtime.
const files = import.meta.glob<unknown>('/content/use-cases/*.json', {
	eager: true,
	import: 'default'
});

const useCasesByLocale = readLocaleFiles(files, readUseCases);

// The tasks and their links are the same in every language; only the text differs.
requireMatchingTranslations('content/use-cases', useCasesByLocale, (list) =>
	list
		.map((item) => [item.id, item.area, item.products.join('+'), item.study ?? '-'].join(' '))
		.join('\n')
);

/** Check the shape of one file, so a typo stops the build instead of showing a broken page. */
function readUseCases(file: string, data: unknown): UseCase[] {
	if (!Array.isArray(data)) throw new Error(`${file} needs a list of use cases`);

	return data.map((item: Record<string, unknown>, index) => {
		const where = `${file}: item ${index + 1}`;
		const { id, area, title, question, text, example, products, study } = item ?? {};
		const { title: exampleTitle, text: exampleText } = (example ?? {}) as Record<string, unknown>;

		if (typeof id !== 'string' || !/^[a-z0-9-]+$/.test(id)) {
			throw new Error(`${where}: "id" needs lowercase letters, digits and hyphens`);
		}
		if (!Array.isArray(products) || products.some((path) => typeof path !== 'string')) {
			throw new Error(`${where}: "products" needs a list of page paths`);
		}

		return {
			id,
			area: requireText(area, `${where}: "area"`),
			title: requireText(title, `${where}: "title"`),
			question: requireText(question, `${where}: "question"`),
			text: requireText(text, `${where}: "text"`),
			example: {
				title: requireText(exampleTitle, `${where}: "example.title"`),
				text: requireText(exampleText, `${where}: "example.text"`)
			},
			products: products as string[],
			study: study === undefined ? undefined : requireText(study, `${where}: "study"`)
		};
	});
}

/** The tasks in `locale`, in the file's order, falling back to another locale's file. */
export function listUseCases(locale: Locale): UseCase[] {
	const list = pickLocale(useCasesByLocale, locale);
	if (!list) throw new Error('content/use-cases has no <locale>.json file');
	return list;
}
