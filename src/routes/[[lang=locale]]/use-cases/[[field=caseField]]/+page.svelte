<script lang="ts">
	import { resolve } from '$app/paths';
	import Link from '#lib/components/Link.svelte';
	import Media from '#lib/components/Media.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import PageMeta from '#lib/components/PageMeta.svelte';
	import PageNav from '#lib/components/PageNav.svelte';
	import { t } from '#lib/i18n/index.ts';
	import { localePrefix } from '#lib/i18n/locales.ts';
	import type { PageProps } from './$types';

	// The use cases are the pages of `content/pages/<locale>.json` that name a `field`.
	let { data }: PageProps = $props();

	let home = $derived(resolve(localePrefix(data.locale)));
</script>

<PageMeta title={t('cases.label')} />

<!-- The tabs narrow the list to one industry. -->
<PageNav nav={data.nav} />

<PageHeader label={t('cases.label')} title={t('cases.title')} />

<div class="section">
	<ul class="case-list">
		{#each data.cases as item (item.path)}
			<li>
				<article class="case">
					<Media image={item.image} />
					<span class="eyebrow">{item.label}</span>
					<h3>{item.name}</h3>
					<p>{item.lead}</p>
					<Link href="{home}{item.path}/">{t('cases.more')}</Link>
				</article>
			</li>
		{/each}
	</ul>
</div>
