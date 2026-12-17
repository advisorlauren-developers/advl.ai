import { locales, type Locale } from '#lib/i18n/locales.ts';
import { requireText } from './json.server.ts';

/** A phone number as written for the page's language, with the `tel:` address that dials it. */
export type Phone = { number: string; href: string };

/**
 * How to reach the company, from `content/company.json`, shown in the footer and the home contact
 * section. Social accounts live in `content/social.json`.
 */
export type Company = {
	email: string;
	/** The main number. */
	phone: Phone;
	/** Business registration number, such as "786-86-03255". */
	businessNumber: string;
	/** Postal address in one language, written on one line. */
	address: string;
	/** Pages that show the address on a map, one for each service, in the order of `mapServices`. */
	maps: { service: MapService; url: string }[];
};

/** Map services offered for the address, in the order they are listed. */
const mapServices = ['naver', 'google'] as const;

export type MapService = (typeof mapServices)[number];

const path = 'content/company.json';

// Bundled at build time, so nothing reads the file system at runtime.
const files = import.meta.glob<unknown>('/content/company.json', {
	eager: true,
	import: 'default'
});

const company = readCompany(files['/content/company.json']);

/** Check the shape of the file, so a typo stops the build instead of showing a broken page. */
function readCompany(data: unknown) {
	const { email, phone, businessNumber, address, maps } = (data ?? {}) as Record<string, unknown>;
	if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
		throw new Error(`${path}: "email" needs an address such as contact@advl.ai`);
	}
	if (typeof businessNumber !== 'string' || !/^\d{3}-\d{2}-\d{5}$/.test(businessNumber)) {
		throw new Error(`${path}: "businessNumber" needs a number such as 786-86-03255`);
	}
	const addressByLocale = (address ?? {}) as Record<string, unknown>;
	const mapsByService = (maps ?? {}) as Record<string, unknown>;

	return {
		email,
		phone: readPhone(phone, 'phone'),
		businessNumber,
		// Every language needs the address, since the home contact section shows it.
		address: Object.fromEntries(
			locales.map((locale) => [
				locale,
				requireText(addressByLocale[locale], `${path}: "address.${locale}"`)
			])
		) as Record<Locale, string>,
		maps: mapServices.map((service) => ({
			service,
			url: readMapLink(mapsByService[service], `${path}: "maps.${service}"`)
		}))
	};
}

/** The file may write the link as plain text, with spaces and Korean; it is encoded here. */
function readMapLink(value: unknown, where: string): string {
	const url = typeof value === 'string' && URL.canParse(value) ? new URL(value) : undefined;
	if (url?.protocol !== 'https:') {
		throw new Error(`${where} needs a link that starts with https://`);
	}
	return url.href;
}

/**
 * A Korean number such as 010-1234-5678 or 02-123-4567. Readers abroad need the country code
 * instead of the leading 0, such as +82 2-123-4567, and the `tel:` address always dials that form.
 */
function readPhone(value: unknown, field: string) {
	if (typeof value !== 'string' || !/^0\d{1,2}-\d{3,4}-\d{4}$/.test(value)) {
		throw new Error(`${path}: "${field}" needs a number such as 010-1234-5678 or 02-123-4567`);
	}
	const withoutZero = value.slice(1);
	return {
		domestic: value,
		international: `+82 ${withoutZero}`,
		href: `tel:+82${withoutZero.replaceAll('-', '')}`
	};
}

/** The company's details, with the address in `locale` and the phone number written for it. */
export function getCompany(locale: Locale): Company {
	const { phone, address } = company;
	return {
		...company,
		phone: {
			// Korean pages write the number as dialled in Korea; other languages add the country code.
			number: locale === 'ko' ? phone.domestic : phone.international,
			href: phone.href
		},
		address: address[locale]
	};
}
