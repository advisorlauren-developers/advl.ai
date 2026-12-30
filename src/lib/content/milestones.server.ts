import type { Locale } from '#lib/i18n/locales.ts';
import { readLocaleFiles, requireText } from './json.server.ts';
import { pickLocale, requireMatchingTranslations } from './translations.server.ts';

/**
 * A month in the milestones of the company page, from `content/milestones/<locale>.json`.
 * Each file is a list of these; the order inside the file does not matter.
 */
export type Milestone = {
	/** Year and month, such as "2026-09". */
	date: string;
	events: string[];
};

// Bundled at build time, so nothing reads the file system at runtime.
const files = import.meta.glob<unknown>('/content/milestones/*.json', {
	eager: true,
	import: 'default'
});

const milestonesByLocale = readLocaleFiles(files, (path, data) =>
	readMilestones(path, data).sort((a, b) => b.date.localeCompare(a.date))
);

// Every translation lists the same months with the same number of events.
requireMatchingTranslations('content/milestones', milestonesByLocale, (list) =>
	list.map(({ date, events }) => `${date}×${events.length}`).join(', ')
);

/** Check the shape of one file, so a typo stops the build instead of showing a broken page. */
function readMilestones(path: string, data: unknown): Milestone[] {
	if (!Array.isArray(data)) throw new Error(`${path}: expected a list of milestones`);

	return data.map((item: { date?: unknown; events?: unknown }, index) => {
		const { date, events } = item;
		const where = `${path}: item ${index + 1}`;
		if (typeof date !== 'string' || !/^\d{4}-(0[1-9]|1[0-2])$/.test(date)) {
			throw new Error(`${where} needs a "date" such as "2026-09"`);
		}
		if (!Array.isArray(events) || events.length === 0) {
			throw new Error(`${where} needs "events", a list of one or more sentences`);
		}
		return {
			date,
			events: events.map((event, number) => requireText(event, `${where}, event ${number + 1}`))
		};
	});
}

/** List the milestones in `locale`, newest first, falling back to another locale's file. */
export function listMilestones(locale: Locale): Milestone[] {
	return pickLocale(milestonesByLocale, locale) ?? [];
}
