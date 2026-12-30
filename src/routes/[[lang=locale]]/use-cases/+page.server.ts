import { pageLabel } from '#lib/content/navigation.server.ts';
import { listParts } from '#lib/content/pages.server.ts';
import { listUseCases } from '#lib/content/use-cases.server.ts';
import { defaultLocale, localeEntries } from '#lib/i18n/locales.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = localeEntries;

export const load: PageServerLoad = ({ params }) => {
	const locale = params.lang ?? defaultLocale;
	// Naming a path also checks it, so a typo in a content file stops the build.
	const named = (path: string) => ({ path, label: pageLabel(locale, path) });
	return {
		// The tasks, with the names of the product area and the products each one points to.
		uses: listUseCases(locale).map(({ area, products, study, ...use }) => ({
			...use,
			area: pageLabel(locale, area),
			products: products.map(named),
			study: study ? named(study) : undefined
		})),
		// The examples reported in full, under the tasks.
		studies: listParts(locale, 'use-cases')
	};
};
