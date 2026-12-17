import { fallbackLocales, type Locale } from './locales.ts';
import en from './messages/en.ts';
import ko from './messages/ko.ts';

const messages = { en, ko } satisfies Record<Locale, Record<string, string>>;

/** A key that exists in at least one locale. */
export type MessageKey = { [L in Locale]: keyof (typeof messages)[L] }[Locale];

export type MessageParams = Record<string, string | number>;

/** Get the message for `key` in `locale`, trying the fallback locales when it is missing. */
export function translate(locale: Locale, key: MessageKey, params?: MessageParams): string {
	for (const candidate of [locale, ...fallbackLocales]) {
		// A locale may not have every key yet.
		const dictionary: Partial<Record<MessageKey, string>> = messages[candidate];
		const message = dictionary[key];
		if (message !== undefined) return fillParams(message, params);
	}

	// Show the key itself so a missing message is easy to spot.
	return key;
}

/** Replace `{name}` placeholders with the matching values from `params`. */
function fillParams(message: string, params: MessageParams = {}): string {
	return message.replace(/\{(\w+)\}/g, (placeholder, name: string) =>
		String(params[name] ?? placeholder)
	);
}
