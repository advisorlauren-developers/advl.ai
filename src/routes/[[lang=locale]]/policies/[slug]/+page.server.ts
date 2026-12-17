import { error } from '@sveltejs/kit';
import { getPolicy, listPolicySlugs } from '#lib/content/policies.server.ts';
import { defaultLocale, localeParams, locales } from '#lib/i18n/locales.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

// Each folder in `content/policies/` becomes a page, such as `/policies/privacy/`,
// matching the addresses the old site used.
export const entries: EntryGenerator = () => {
	return locales.flatMap((locale) =>
		listPolicySlugs().map((slug) => ({ ...localeParams(locale), slug }))
	);
};

export const load: PageServerLoad = ({ params }) => {
	const policy = getPolicy(params.slug, params.lang ?? defaultLocale);
	if (!policy) error(404, 'Not Found');

	return { policy };
};
