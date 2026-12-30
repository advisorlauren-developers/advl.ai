import packageJson from '../../../package.json';
import { getCompany } from '#lib/content/company.server.ts';
import { listLeaders } from '#lib/content/leaders.server.ts';
import { listMilestones } from '#lib/content/milestones.server.ts';
import { listPartnerRows } from '#lib/content/partners.server.ts';
import { findPage } from '#lib/content/pages.server.ts';
import { listSocialAccounts } from '#lib/content/social.server.ts';
import { defaultLocale } from '#lib/i18n/locales.ts';
import { readTokens } from './tokens.server.ts';
import type { PageServerLoad } from './$types';

// The page is in English, like the components' default language. It has no Korean version.
export const load: PageServerLoad = () => {
	const locale = defaultLocale;
	return {
		version: packageJson.version,
		tokens: readTokens(),
		// A page with a picture, for the tile that shows a photo.
		photoPage: findPage(locale, 'physical-ai/edge'),
		logoRows: listPartnerRows(locale),
		milestones: listMilestones(locale).slice(0, 3),
		leaders: listLeaders(locale).slice(0, 3),
		company: getCompany(locale),
		social: listSocialAccounts()
	};
};
