<script lang="ts">
	import FeedViewPicker from '#lib/components/FeedViewPicker.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import PageMeta from '#lib/components/PageMeta.svelte';
	import PageNav from '#lib/components/PageNav.svelte';
	import PaperRow from '#lib/components/PaperRow.svelte';
	import type { Publication } from '#lib/content/publications.server.ts';
	import { t } from '#lib/i18n/index.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const yearsId = $props.id();

	// Grouped by year. The papers are newest first, so each year's papers sit next to each other.
	let years = $derived.by(() => {
		const groups: { year: string; papers: Publication[] }[] = [];
		for (const paper of data.papers) {
			const year = paper.date.slice(0, 4);
			const last = groups.at(-1);
			if (last?.year === year) last.papers.push(paper);
			else groups.push({ year, papers: [paper] });
		}
		return groups;
	});
</script>

<PageMeta title={t('publications.title')} description={t('publications.description')} />

<PageNav nav={data.nav} />

<PageHeader title={t('publications.title')} description={t('publications.description')} />

<!--
	By default papers read as a simple list, like the references at the end of a paper. The same rows
	change shape with the picked view (see feed.css); the grid and the list show their drawn covers.
-->
<div class="section feed">
	<FeedViewPicker page="publications" defaultView="simple" />

	{#each years as { year, papers } (year)}
		<section class="news-year" aria-labelledby="{yearsId}-{year}">
			<h2 class="news-year-title" id="{yearsId}-{year}">{year}</h2>
			<ul class="paper-list">
				{#each papers as paper (paper.slug)}
					<PaperRow {paper} />
				{/each}
			</ul>
		</section>
	{/each}
</div>
