<script lang="ts">
	import FeedViewPicker from '#lib/components/FeedViewPicker.svelte';
	import NewsCard from '#lib/components/NewsCard.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import PageMeta from '#lib/components/PageMeta.svelte';
	import PageNav from '#lib/components/PageNav.svelte';
	import type { NewsItem } from '#lib/content/newsroom.server.ts';
	import { t } from '#lib/i18n/index.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const yearsId = $props.id();

	// The flagged story, or else the newest, leads as a wide card above the years.
	let featured = $derived(data.items.find((item) => item.featured) ?? data.items[0]);

	// Grouped by year. The items are newest first, so each year's items sit next to each other.
	let years = $derived.by(() => {
		const groups: { year: string; items: NewsItem[] }[] = [];
		for (const item of data.items) {
			if (item === featured) continue;
			const year = item.date.slice(0, 4);
			const last = groups.at(-1);
			if (last?.year === year) last.items.push(item);
			else groups.push({ year, items: [item] });
		}
		return groups;
	});
</script>

<PageMeta title={t('newsroom.title')} description={t('newsroom.description')} />

<PageNav nav={data.nav} />

<PageHeader title={t('newsroom.title')} description={t('newsroom.description')} />

<!-- The same cards change shape with the picked view (see feed.css). -->
<div class="section feed">
	<FeedViewPicker page="newsroom" defaultView="grid" />

	{#if featured}
		<NewsCard item={featured} featured />
	{/if}

	{#each years as { year, items } (year)}
		<section class="news-year" aria-labelledby="{yearsId}-{year}">
			<h2 class="news-year-title" id="{yearsId}-{year}">{year}</h2>
			<ul class="news-grid">
				{#each items as item (item.slug)}
					<li><NewsCard {item} /></li>
				{/each}
			</ul>
		</section>
	{/each}
</div>
