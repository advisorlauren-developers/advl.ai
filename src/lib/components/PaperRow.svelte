<script lang="ts">
	import PaperCover from './PaperCover.svelte';
	import type { Publication } from '#lib/content/publications.server.ts';
	import { formatDate, t } from '#lib/i18n/index.ts';

	let { paper }: { paper: Publication } = $props();

	let kind = $derived(t(`publications.kind.${paper.kind}`));
</script>

<!--
	One paper in a `.paper-list`, read like a reference at the end of a paper: kind and date, then
	title, authors and venue. The drawn cover shows only in the publications page's grid and list
	views (see feed.css). A paper may be in a fallback language, so mark the language it is written in.
-->
<li class="paper" lang={paper.locale}>
	<PaperCover
		label="{kind} / {paper.date.slice(0, 4)}"
		topic={paper.topic}
		tone={paper.tone}
		seed={paper.slug}
	/>
	<p class="paper-meta">
		<b>{kind}</b>
		<time datetime={paper.date}>{formatDate(paper.date)}</time>
	</p>
	<div class="paper-body">
		<h3 class="paper-title">
			<!-- A paper on another site, so there is no route to resolve. -->
			<!-- It opens in a new window, so the visitor keeps their place in the list. -->
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
			<a href={paper.link} target="_blank" rel="noopener">
				{paper.title}<span class="visually-hidden">{t('site.externalNewWindow')}</span>
			</a>
		</h3>
		{#if paper.authors}<p class="paper-authors">{paper.authors}</p>{/if}
		<p class="paper-venue">{paper.venue}</p>
	</div>
</li>
