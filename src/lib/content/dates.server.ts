/** Check a date from front matter: "2026-10-30", or "2026-09" or "2025" when the day or month is not known. */
export function readDate(path: string, date: string | undefined): string {
	if (!date || !/^\d{4}(-\d{2}(-\d{2})?)?$/.test(date) || Number.isNaN(Date.parse(date))) {
		throw new Error(`${path}: front matter needs a date such as 2026-10-30, 2026-09 or 2025`);
	}
	return date;
}

/**
 * Sort order for dated items, newest first. A date with only a year or month sorts after the dated
 * items of that period: "2025" as "2025-00-00".
 */
export function newestFirst(a: { date: string }, b: { date: string }): number {
	return sortKey(b.date).localeCompare(sortKey(a.date));
}

function sortKey(date: string): string {
	return `${date}-00-00`.slice(0, 10);
}
