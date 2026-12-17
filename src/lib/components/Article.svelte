<script lang="ts">
	import type { Policy } from '#lib/content/policies.server.ts';
	import { formatDate, t } from '#lib/i18n/index.ts';
	import PageHeader from './PageHeader.svelte';

	/** A policy page: its title, date, a table of contents and the text. */
	let { policy }: { policy: Policy } = $props();

	const contentsId = $props.id();

	// A table of contents only helps a document with several sections.
	let contents = $derived(policy.headings.length > 1 ? policy.headings : []);
</script>

<!-- The text may be in a fallback language, so mark the language it is written in. -->
<article lang={policy.locale}>
	<PageHeader title={policy.title} description={policy.summary}>
		{#if policy.date}
			<p class="page-header-meta"><time datetime={policy.date}>{formatDate(policy.date)}</time></p>
		{/if}
	</PageHeader>

	<div class="section article-body">
		{#if contents.length > 0}
			<nav class="article-contents" aria-labelledby={contentsId}>
				<h2 class="eyebrow marker" id={contentsId}>{t('article.contents')}</h2>
				<ol>
					{#each contents as heading (heading.id)}
						<li><a href="#{heading.id}">{heading.text}</a></li>
					{/each}
				</ol>
			</nav>
		{/if}
		<div class="prose">
			<!-- eslint-disable-next-line svelte/no-at-html-tags -- rendered from Markdown files in this repository -->
			{@html policy.html}
		</div>
	</div>
</article>
