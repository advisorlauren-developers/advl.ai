<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import { page } from '$app/state';
	import { currentLocale, defaultLocale, locales, pathInLocale, t } from '#lib/i18n/index.ts';
	import type { Locale } from '#lib/i18n/index.ts';

	type Props = {
		/**
		 * Name of the page. The site name follows it in the browser tab and link previews.
		 * The home page leaves it out and shows the site name alone.
		 */
		title?: string;
		/** A sentence or two for search results and link previews. Defaults to the site's. */
		description?: string;
	};

	let { title, description }: Props = $props();

	const siteName = 'Advisor Lauren';
	const ogLocales: Record<Locale, string> = { en: 'en_US', ko: 'ko_KR' };

	// The logo on a dark background, shared by every page. The logo sits inside the middle square,
	// because some apps crop the picture to one.
	const image = asset('link-preview.png');

	let summary = $derived(description ?? t('site.description'));

	// Link previews and search engines need full addresses. While pages are built, the origin is
	// the live site's (see `paths.origin` in vite.config.ts).
	function address(locale: Locale): string {
		return `${page.url.origin}${resolve(pathInLocale(locale))}`;
	}
</script>

<svelte:head>
	<title>{title ? `${title} | ${siteName}` : siteName}</title>
	<meta name="description" content={summary} />
	<link rel="canonical" href={address(currentLocale())} />
	{#each locales as locale (locale)}
		<link rel="alternate" hreflang={locale} href={address(locale)} />
	{/each}
	<link rel="alternate" hreflang="x-default" href={address(defaultLocale)} />

	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={siteName} />
	<meta property="og:title" content={title ?? siteName} />
	<meta property="og:description" content={summary} />
	<meta property="og:url" content={address(currentLocale())} />
	<meta property="og:locale" content={ogLocales[currentLocale()]} />
	<meta property="og:image" content="{page.url.origin}{image}" />
	<meta property="og:image:type" content="image/png" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={siteName} />
	<!-- X shows the picture above at full width. -->
	<meta name="twitter:card" content="summary_large_image" />
</svelte:head>
