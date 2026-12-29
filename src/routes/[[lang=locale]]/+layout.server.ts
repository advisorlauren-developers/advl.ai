import { getCompany } from '#lib/content/company.server.ts';
import { listFooterLinks, listNavGroups } from '#lib/content/navigation.server.ts';
import { listSocialAccounts } from '#lib/content/social.server.ts';
import { defaultLocale } from '#lib/i18n/locales.ts';
import type { LayoutServerLoad } from './$types';

export const load: LayoutServerLoad = ({ params }) => {
	const locale = params.lang ?? defaultLocale;
	return {
		// The footer and the contact page both show the company details and social accounts.
		company: getCompany(locale),
		social: listSocialAccounts(),
		// The header's menus and the footer's links name pages from the content files.
		navGroups: listNavGroups(locale),
		footerLinks: listFooterLinks(locale)
	};
};
