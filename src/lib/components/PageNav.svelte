<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PageNav } from '#lib/content/navigation.server.ts';
	import { currentLocale, localePrefix, t } from '#lib/i18n/index.ts';

	/** The page and those beside it, from `getPageNav`. */
	let { nav }: { nav: PageNav } = $props();

	let home = $derived(resolve(localePrefix(currentLocale())));
</script>

<!--
	Tabs under the site header of an inner page: the page and those beside it. A page with none
	beside it shows nothing. The paths were resolved above, with the locale's home page.
-->
{#if nav.tabs.length > 1}
	<!-- eslint-disable svelte/no-navigation-without-resolve -->
	<nav class="page-tabs" aria-label={t('page.sections')}>
		{#each nav.tabs as tab (tab.path)}
			<a href="{home}{tab.path}/" aria-current={tab.current ? 'page' : undefined}>{tab.label}</a>
		{/each}
	</nav>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
{/if}
