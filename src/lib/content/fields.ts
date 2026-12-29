/**
 * Industries a use case belongs to. The use cases page lists the cases of one industry at
 * `use-cases/<field>/`. Shared with the route matcher, so this file holds no content.
 */
export const caseFields = ['defense', 'energy', 'industrial'] as const;

export type CaseField = (typeof caseFields)[number];

export function isCaseField(value: unknown): value is CaseField {
	return caseFields.includes(value as CaseField);
}
