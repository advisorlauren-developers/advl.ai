import type { Locale } from '#lib/i18n/locales.ts';
import { readLocaleFiles, requireText } from './json.server.ts';
import { pickLocale, requireMatchingTranslations } from './translations.server.ts';

/** The mission page's text, from `content/mission/<locale>.json`. */
export type Mission = {
	/** Shown under the page title and used as the page description. */
	statement: string;
	/** One section per line of work, such as unmanned systems and decision support, kept apart. */
	sections: MissionSection[];
};

export type MissionSection = {
	/** Small label above the title that names the line of work. */
	label: string;
	title: string;
	/** Paragraph before the stages. */
	text: string;
	/** Stages of the cycle, in order. What the last one yields feeds the first. */
	phases: string[];
	/** Optional paragraph after the stages. */
	closing?: string;
};

// Bundled at build time, so nothing reads the file system at runtime.
const files = import.meta.glob<unknown>('/content/mission/*.json', {
	eager: true,
	import: 'default'
});

const missionByLocale = readLocaleFiles(files, readMission);

// Each phase is a tile, so every translation has the same sections with the same number of them.
requireMatchingTranslations('content/mission', missionByLocale, ({ sections }) =>
	sections.map(({ phases }) => `${phases.length} phases`).join(', ')
);

/** Check the shape of one file, so a typo stops the build instead of showing a broken page. */
function readMission(path: string, data: unknown): Mission {
	const { statement, sections } = (data ?? {}) as Record<string, unknown>;
	if (!Array.isArray(sections) || sections.length === 0) {
		throw new Error(`${path}: "sections" needs a list of one or more sections`);
	}

	return {
		statement: requireText(statement, `${path}: "statement"`),
		sections: sections.map((section, index) =>
			readSection(`${path}: "sections" item ${index + 1}`, section)
		)
	};
}

function readSection(where: string, data: unknown): MissionSection {
	const { label, title, text, phases, closing } = (data ?? {}) as Record<string, unknown>;
	if (!Array.isArray(phases) || phases.length < 2) {
		throw new Error(`${where}: "phases" needs a list of two or more stages`);
	}

	return {
		label: requireText(label, `${where}: "label"`),
		title: requireText(title, `${where}: "title"`),
		text: requireText(text, `${where}: "text"`),
		phases: phases.map((phase, index) =>
			requireText(phase, `${where}: "phases" item ${index + 1}`)
		),
		closing: closing === undefined ? undefined : requireText(closing, `${where}: "closing"`)
	};
}

/** The mission text in `locale`, falling back to another locale's file. */
export function getMission(locale: Locale): Mission {
	const mission = pickLocale(missionByLocale, locale);
	if (!mission) throw new Error('content/mission has no <locale>.json file');
	return mission;
}
