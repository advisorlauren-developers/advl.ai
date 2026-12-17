import type { Locale } from '#lib/i18n/locales.ts';
import { readLocaleFiles, requireText } from './json.server.ts';
import { pickLocale, requireMatchingTranslations } from './translations.server.ts';

/** The mission page's text, from `content/mission/<locale>.json`. */
export type Mission = {
	/** Shown under the page title and used as the page description. */
	statement: string;
	cycle: {
		title: string;
		text: string;
		/** Stages of the development cycle, in order. What the last one yields feeds the first. */
		phases: string[];
	};
	/** Closing paragraph about the research behind the cycle. */
	research: string;
};

// Bundled at build time, so nothing reads the file system at runtime.
const files = import.meta.glob<unknown>('/content/mission/*.json', {
	eager: true,
	import: 'default'
});

const missionByLocale = readLocaleFiles(files, readMission);

// Each phase is a tile, so every translation has the same number of them.
requireMatchingTranslations(
	'content/mission',
	missionByLocale,
	({ cycle }) => `${cycle.phases.length} phases`
);

/** Check the shape of one file, so a typo stops the build instead of showing a broken page. */
function readMission(path: string, data: unknown): Mission {
	const { statement, cycle, research } = (data ?? {}) as Record<string, unknown>;
	const { title, text, phases } = (cycle ?? {}) as Record<string, unknown>;
	if (!Array.isArray(phases) || phases.length < 2) {
		throw new Error(`${path}: "cycle.phases" needs a list of two or more stages`);
	}

	return {
		statement: requireText(statement, `${path}: "statement"`),
		cycle: {
			title: requireText(title, `${path}: "cycle.title"`),
			text: requireText(text, `${path}: "cycle.text"`),
			phases: phases.map((phase, index) =>
				requireText(phase, `${path}: "cycle.phases" item ${index + 1}`)
			)
		},
		research: requireText(research, `${path}: "research"`)
	};
}

/** The mission text in `locale`, falling back to another locale's file. */
export function getMission(locale: Locale): Mission {
	const mission = pickLocale(missionByLocale, locale);
	if (!mission) throw new Error('content/mission has no <locale>.json file');
	return mission;
}
