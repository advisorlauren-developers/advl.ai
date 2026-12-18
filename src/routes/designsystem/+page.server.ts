import packageJson from '../../../package.json';
import { getCompany } from '#lib/content/company.server.ts';
import { listLeaders } from '#lib/content/leaders.server.ts';
import { listMilestones } from '#lib/content/milestones.server.ts';
import { getMission } from '#lib/content/mission.server.ts';
import { listNews } from '#lib/content/newsroom.server.ts';
import { listPartnerRows } from '#lib/content/partners.server.ts';
import { listProductTiles } from '#lib/content/products.server.ts';
import { listPublications } from '#lib/content/publications.server.ts';
import { listSocialAccounts } from '#lib/content/social.server.ts';
import { defaultLocale } from '#lib/i18n/locales.ts';
import { readTokens } from './tokens.server.ts';
import type { PageServerLoad } from './$types';

// The page is in English, like the components' default language. It has no Korean version.
export const load: PageServerLoad = () => {
	const locale = defaultLocale;
	const news = listNews(locale);
	return {
		version: packageJson.version,
		tokens: readTokens(),
		// A few real items, so the components show what the site shows.
		news: news.slice(0, 3),
		// A story with related coverage, so the lead card shows its toggle too.
		featured: news.find((item) => item.coverage.length > 0) ?? news[0],
		papers: listPublications(locale).slice(0, 3),
		tiles: listProductTiles(locale),
		logoRows: listPartnerRows(locale),
		milestones: listMilestones(locale).slice(0, 3),
		mission: getMission(locale).sections[0],
		leaders: listLeaders(locale).slice(0, 3),
		company: getCompany(locale),
		social: listSocialAccounts()
	};
};
