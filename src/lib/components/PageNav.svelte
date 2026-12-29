<script lang="ts">
	import { resolve } from '$app/paths';
	import type { PageNav } from '#lib/content/navigation.server.ts';
	import { currentLocale, localePrefix, t } from '#lib/i18n/index.ts';

	/** Where the page sits in the site, from `getPageNav`. */
	let { nav }: { nav: PageNav } = $props();

	let home = $derived(resolve(localePrefix(currentLocale())));
	// The home page's path is empty; every other page's address ends in a slash.
	const address = (path: string) => (path ? `${home}${path}/` : home);
</script>

<!--
	Under the site header of an inner page: the way back up to the home page, then the pages
	beside this one. The paths were resolved above, with the locale's home page.
-->
<!-- eslint-disable svelte/no-navigation-without-resolve -->
<div class="page-nav">
	<nav aria-label={t('page.breadcrumb')}>
		<ol class="breadcrumb">
			{#each nav.trail as step, index (index)}
				<li>
					{#if index === nav.trail.length - 1}
						<span aria-current="page">{step.label}</span>
					{:else if step.path !== undefined}
						<a href={address(step.path)}>{step.label}</a>
					{:else}
						{step.label}
					{/if}
				</li>
			{/each}
		</ol>
	</nav>
	{#if nav.tabs.length > 1}
		<nav class="page-tabs" aria-label={t('page.sections')}>
			{#each nav.tabs as tab (tab.path)}
				<a href={address(tab.path)} aria-current={tab.current ? 'page' : undefined}>{tab.label}</a>
			{/each}
		</nav>
	{/if}
</div>
<!-- eslint-enable svelte/no-navigation-without-resolve -->
