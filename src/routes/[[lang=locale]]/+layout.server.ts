import { getCompany } from '#lib/content/company.server.ts';
import { listSocialAccounts } from '#lib/content/social.server.ts';
import { defaultLocale } from '#lib/i18n/locales.ts';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = ({ params }) => {
	// The footer and the home contact section both show the company details and social accounts.
	return {
		company: getCompany(params.lang ?? defaultLocale),
		social: listSocialAccounts()
	};
};
