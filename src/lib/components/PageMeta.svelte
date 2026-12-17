<script lang="ts">
	import { resolve } from '$app/paths';
	import { page } from '$app/state';
	import { currentLocale, defaultLocale, locales, pathInLocale, t } from '#lib/i18n/index.ts';
	import type { Locale } from '#lib/i18n/index.ts';

	type Props = {
		/** Name of the page. The site name follows it in the browser tab and link previews. */
		title: string;
		/** A sentence or two for search results and link previews. Defaults to the site's. */
		description?: string;
	};

	let { title, description }: Props = $props();

	const siteName = 'Advisor Lauren';
	const ogLocales: Record<Locale, string> = { en: 'en_US', ko: 'ko_KR' };

	let summary = $derived(description ?? t('site.description'));

	// Link previews and search engines need full addresses. While pages are built, the origin is
	// the live site's (see `paths.origin` in vite.config.ts).
	function address(locale: Locale): string {
		return `${page.url.origin}${resolve(pathInLocale(locale))}`;
	}
</script>

<svelte:head>
	<title>{title} | {siteName}</title>
	<meta name="description" content={summary} />
	<link rel="canonical" href={address(currentLocale())} />
	{#each locales as locale (locale)}
		<link rel="alternate" hreflang={locale} href={address(locale)} />
	{/each}
	<link rel="alternate" hreflang="x-default" href={address(defaultLocale)} />

	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={siteName} />
	<meta property="og:title" content={title} />
	<meta property="og:description" content={summary} />
	<meta property="og:url" content={address(currentLocale())} />
	<meta property="og:locale" content={ogLocales[currentLocale()]} />
	<meta name="twitter:card" content="summary" />
</svelte:head>
