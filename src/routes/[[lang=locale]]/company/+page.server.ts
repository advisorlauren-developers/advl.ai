import { error } from '@sveltejs/kit';
import { listLeaders } from '#lib/content/leaders.server.ts';
import { listMilestones } from '#lib/content/milestones.server.ts';
import { findPage } from '#lib/content/pages.server.ts';
import { defaultLocale, localeEntries } from '#lib/i18n/locales.ts';
import type { EntryGenerator, PageServerLoad } from './$types';

export const entries: EntryGenerator = localeEntries;

export const load: PageServerLoad = ({ params }) => {
	const locale = params.lang ?? defaultLocale;
	/** The text of one section, from `content/pages/<locale>.json`. */
	const part = (id: string) => {
		const page = findPage(locale, `company/${id}`);
		if (!page) error(500, `content/pages has no "company/${id}"`);
		return page;
	};
	return {
		vision: part('vision'),
		milestones: listMilestones(locale),
		team: part('team'),
		leaders: listLeaders(locale),
		careers: part('careers')
	};
};
