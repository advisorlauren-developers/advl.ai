import { goto } from '$app/navigation';
import { resolve } from '$app/paths';
import { page } from '$app/state';
import { defaultLocale, localeCookie, localePrefix, type Locale } from './locales.ts';
import { translate, type MessageKey, type MessageParams } from './translate.ts';

export {
	defaultLocale,
	isLocale,
	languages,
	localePrefix,
	locales,
	type Locale
} from './locales.ts';
export type { MessageKey } from './translate.ts';

/** Locale of the current page. Pages outside a locale, such as errors, use the default. */
export function currentLocale(): Locale {
	return page.data.locale ?? defaultLocale;
}

/** Translate `key` into the current page's locale. For use in components. */
export function t(key: MessageKey, params?: MessageParams): string {
	return translate(currentLocale(), key, params);
}

/**
 * Format an ISO date such as "2026-12-15" for the current page's locale. For use in components.
 * A date with only a month ("2026-09") or a year ("2025") shows only those parts.
 */
export function formatDate(date: string): string {
	const parts = date.split('-').length;
	// Date-only strings are read as UTC, so format in UTC to keep the same day everywhere.
	return new Date(date).toLocaleDateString(currentLocale(), {
		year: 'numeric',
		month: parts > 1 ? 'long' : undefined,
		day: parts > 2 ? 'numeric' : undefined,
		timeZone: 'UTC'
	});
}

/** Path of the current page in `locale`, such as "ko/newsroom/". Pass it to `resolve`. */
export function pathInLocale(locale: Locale) {
	// Take the base path and the current locale's prefix off the address and put the new prefix on.
	const current = resolve(localePrefix(currentLocale()));
	return `${localePrefix(locale)}${page.url.pathname.slice(current.length)}` as const;
}

/** Save the chosen locale in the cookie and show the current page in that locale. */
export async function setLocale(locale: Locale): Promise<void> {
	const secure = location.protocol === 'https:' ? '; secure' : '';
	document.cookie = `${localeCookie.name}=${locale}; path=/; max-age=${localeCookie.maxAge}; samesite=lax${secure}`;

	// The page stays the same, only its language changes, so keep the reader where they were:
	// the scroll position, and the focus on the language picker.
	await goto(resolve(pathInLocale(locale)), { reset: false });
}
