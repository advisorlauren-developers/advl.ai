import { iconPaths, type IconName } from '#lib/components/icons.ts';
import { requireText } from './json.server.ts';

/**
 * A social account from `content/social.json`, shown in the footer and the home contact section.
 * The file is a list of these, in the order they appear.
 */
export type SocialAccount = {
	/** Brand name, the same in every language. */
	name: string;
	/** The `Icon` that draws its logo. */
	icon: IconName;
	/** Profile address. Left empty, the account still shows in both places, without a link. */
	url?: string;
};

const path = 'content/social.json';

// Bundled at build time, so nothing reads the file system at runtime.
const files = import.meta.glob<unknown>('/content/social.json', {
	eager: true,
	import: 'default'
});

const accounts = readAccounts(files['/content/social.json']);

function isIconName(name: string): name is IconName {
	return Object.hasOwn(iconPaths, name);
}

/** Check the shape of the file, so a typo stops the build instead of showing a broken page. */
function readAccounts(data: unknown): SocialAccount[] {
	if (!Array.isArray(data)) throw new Error(`${path}: expected a list of accounts`);

	return data.map((item: { name?: unknown; icon?: unknown; url?: unknown }, index) => {
		const { name, icon, url = '' } = item;
		const where = `${path}: item ${index + 1}`;
		if (typeof icon !== 'string' || !isIconName(icon)) {
			throw new Error(`${where} needs an "icon", one of: ${Object.keys(iconPaths).join(', ')}`);
		}
		if (typeof url !== 'string' || (url !== '' && !url.startsWith('https://'))) {
			throw new Error(`${where}: "url" must start with https://, or be empty until there is one`);
		}
		return { name: requireText(name, `${where}: "name"`), icon, ...(url && { url }) };
	});
}

/** The social accounts, in the order of the file. */
export function listSocialAccounts(): SocialAccount[] {
	return accounts;
}
