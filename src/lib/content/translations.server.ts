import { fallbackLocales, type Locale } from '#lib/i18n/locales.ts';

/** The value for `locale`, or for the first fallback locale that has one. */
export function pickLocale<T>(byLocale: Partial<Record<Locale, T>>, locale: Locale): T | undefined {
	for (const candidate of [locale, ...fallbackLocales]) {
		const value = byLocale[candidate];
		if (value !== undefined) return value;
	}
}

/**
 * Stop the build when the translations of one item differ in what they must share, such as a
 * date, a link or the number of points, so a value changed in one language alone cannot slip
 * through. `outline` sums up those values for one translation.
 */
export function requireMatchingTranslations<T>(
	folder: string,
	byLocale: Partial<Record<Locale, T>>,
	outline: (value: T) => string
) {
	const [first, ...rest] = Object.entries(byLocale).map(([locale, value]) => ({
		locale,
		outline: outline(value)
	}));
	for (const { locale, outline: other } of rest) {
		if (other !== first.outline) {
			throw new Error(
				`${folder}: the ${locale} file does not match the ${first.locale} file:\n` +
					`  ${locale}: ${other}\n  ${first.locale}: ${first.outline}`
			);
		}
	}
}
