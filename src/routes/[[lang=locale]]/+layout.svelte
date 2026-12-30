<script lang="ts">
	import { onNavigate } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import LanguagePicker from '#lib/components/LanguagePicker.svelte';
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import SiteHeader from '#lib/components/SiteHeader.svelte';
	import ThemeToggle from '#lib/components/ThemeToggle.svelte';
	import { pageAddress } from '#lib/content/address.ts';
	import { isLocale, languages, localePrefix, setLocale, t } from '#lib/i18n/index.ts';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();

	// Pages are built ahead of time, so this is the year of the last build.
	const year = new Date().getFullYear();

	let home = $derived(resolve(localePrefix(data.locale)));
	/** The open page's address after the locale, such as "physical-ai/". */
	let path = $derived(page.url.pathname.slice(home.length));

	/** A link of the header. One to a section never matches the open page, so only a page is marked. */
	const headerLink = ({
		path: to,
		label,
		note
	}: {
		path: string;
		label: string;
		note?: string;
	}) => ({
		href: `${home}${pageAddress(to)}`,
		label,
		note,
		current: path === pageAddress(to)
	});

	/** The header's menus and links, with the open page marked. A menu's name leads to its page. */
	let navItems = $derived(
		data.navItems.map((item) =>
			'links' in item
				? { ...headerLink(item), id: item.id, links: item.links.map(headerLink) }
				: headerLink(item)
		)
	);

	/** Footer link columns, in order. */
	let footerGroups = $derived([
		{
			title: t('footer.explore'),
			links: data.footerLinks.map((link) => ({
				href: `${home}${pageAddress(link.path)}`,
				label: link.label
			}))
		},
		{
			title: t('footer.contact'),
			// The email, then the same social accounts as the contact page. An account without an
			// address yet shows unlinked.
			links: [
				{ href: `mailto:${data.company.email}`, label: data.company.email },
				...data.social.map(({ name, url }) => ({ href: url, label: name, external: true }))
			]
		}
	]);

	// Only the Korean pages show the business registration number.
	let footerDetails = $derived(
		data.locale === 'ko'
			? [t('footer.businessNumber', { number: data.company.businessNumber })]
			: []
	);

	let legalLinks = $derived([
		{ href: resolve(`${localePrefix(data.locale)}policies/privacy/`), label: t('footer.privacy') },
		{ href: resolve(`${localePrefix(data.locale)}policies/term/`), label: t('footer.terms') }
	]);

	function changeLocale(code: string) {
		if (isLocale(code)) void setLocale(code);
	}

	// The page scrolls smoothly to sections (see base.css), but on a new page the scroll to its top
	// or to a section would start from where the last page was. Any wheel or trackpad input during
	// that glide stops it, leaving the visitor in the middle of the new page. Jump there instead.
	onNavigate(({ from, to, complete }) => {
		if (from?.url.pathname === to?.url.pathname) return;
		const root = document.documentElement;
		const restore = () => root.style.removeProperty('scroll-behavior');
		root.style.scrollBehavior = 'auto';
		// Reading the style applies it now. Otherwise Chrome may scroll to the top with the old one.
		void getComputedStyle(root).scrollBehavior;
		// SvelteKit scrolls before `complete` settles. A cancelled navigation rejects it instead.
		void complete.then(restore, restore);
	});

	// The prerendered HTML has the right `lang`, but moving between locales in the browser keeps the old one.
	$effect(() => {
		document.documentElement.lang = data.locale;
	});
</script>

<a class="skip-link" href="#main">{t('site.skip')}</a>

<SiteHeader homeHref={home} items={navItems} navLabel={t('nav.label')} menuLabel={t('nav.menu')}>
	{#snippet tools()}
		<LanguagePicker
			{languages}
			value={data.locale}
			label={t('language.select')}
			onchange={changeLocale}
		/>
		<ThemeToggle />
	{/snippet}
</SiteHeader>

<div class="page">
	<main id="main">
		{@render children()}
	</main>

	<SiteFooter
		groups={footerGroups}
		navLabel={t('footer.label')}
		externalNote={t('site.externalNewWindow')}
		copyright={t('footer.copyright', { year })}
		details={footerDetails}
		{legalLinks}
	/>
</div>
