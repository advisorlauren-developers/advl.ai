import { isLocale, type Locale } from '#lib/i18n/locales.ts';

/**
 * Check each `<locale>.json` file of one content folder with `read`, keyed by locale.
 * Pass the result of `import.meta.glob`, which needs a literal path in each loader.
 */
export function readLocaleFiles<T>(
	files: Record<string, unknown>,
	read: (path: string, data: unknown) => T
): Partial<Record<Locale, T>> {
	const byLocale: Partial<Record<Locale, T>> = {};
	for (const [path, data] of Object.entries(files)) {
		const locale = path.slice(path.lastIndexOf('/') + 1, -'.json'.length);
		if (!isLocale(locale)) throw new Error(`${path}: "${locale}" is not a supported locale`);
		byLocale[locale] = read(path, data);
	}
	return byLocale;
}

/** `value` when it is text with something in it; otherwise stop the build, naming `where`. */
export function requireText(value: unknown, where: string): string {
	if (typeof value !== 'string' || value.trim() === '') throw new Error(`${where} needs text`);
	return value;
}
