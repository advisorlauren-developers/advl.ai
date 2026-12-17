/** Locales the app supports. */
export const locales = ['en', 'ko'] as const;

export type Locale = (typeof locales)[number];

/** Locales to fall back to, highest priority first. */
export const fallbackLocales = ['en', 'ko'] as const satisfies readonly Locale[];

/** Its pages have no address prefix: `/newsroom/` is English and `/ko/newsroom/` is Korean. */
export const defaultLocale: Locale = fallbackLocales[0];

/** How each locale is shown to visitors, written in its own language. */
const names: Record<Locale, string> = {
	en: 'English',
	ko: '한국어'
};

/** Options for a language picker. */
export const languages = locales.map((code) => ({ code, name: names[code] }));

/**
 * Cookie that stores the locale a visitor picked.
 * The script in `src/app.html` reads it and has its own list of locales; keep them in step.
 */
export const localeCookie = {
	name: 'locale',
	maxAge: 60 * 60 * 24 * 365
} as const;

export function isLocale(value: unknown): value is Locale {
	return locales.includes(value as Locale);
}

/** Start of a locale's addresses, for `resolve()`: nothing for the default locale, `ko/` for Korean. */
export function localePrefix(locale: Locale): '' | `${Locale}/` {
	return locale === defaultLocale ? '' : `${locale}/`;
}

/** Value of the optional `lang` route parameter for a locale. The default locale leaves it out. */
export function localeParams(locale: Locale): { lang?: Locale } {
	return locale === defaultLocale ? {} : { lang: locale };
}

/** Prerender entries for a route whose only parameter is the locale. */
export function localeEntries(): { lang?: Locale }[] {
	return locales.map((locale) => localeParams(locale));
}
