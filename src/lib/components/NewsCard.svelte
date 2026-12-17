<script lang="ts">
	import Icon from './Icon.svelte';
	import type { NewsItem } from '#lib/content/newsroom.server.ts';
	import { formatDate, t } from '#lib/i18n/index.ts';

	type Props = {
		item: NewsItem;
		/** The lead story: a wide card with the cover beside a larger title. */
		featured?: boolean;
	};

	let { item, featured = false }: Props = $props();

	const coverageId = $props.id();

	let showCoverage = $state(false);
</script>

<!-- An item may be in a fallback language, so mark the language it is written in. -->
<article class={['news-card', featured && 'featured']} lang={item.locale}>
	<div class="news-cover">
		<!-- The title says what the story is about. -->
		<img src={item.cover} alt="" loading={featured ? 'eager' : 'lazy'} />
	</div>

	<div class="news-card-body">
		<p class="news-byline">
			<time datetime={item.date}>{formatDate(item.date)}</time>
			<!-- The link opens this outlet's article, so its name stands out. -->
			<span class="news-source">{item.source}</span>
		</p>

		<!-- An article on another site, so there is no route to resolve. It opens in a new window,
			so the visitor keeps their place in the list. -->
		<!-- eslint-disable svelte/no-navigation-without-resolve -->
		<svelte:element this={featured ? 'h2' : 'h3'} class="news-title">
			<!-- The link stretches over the whole card (see news.css), so its name is just the title. -->
			<a class="news-card-link" href={item.link} target="_blank" rel="noopener">
				{item.title}<span class="visually-hidden">{t('site.externalNewWindow')}</span>
			</a>
		</svelte:element>
		<!-- eslint-enable svelte/no-navigation-without-resolve -->

		{#if item.coverage.length > 0}
			<button
				class="news-coverage-toggle"
				type="button"
				aria-expanded={showCoverage}
				aria-controls={coverageId}
				onclick={() => (showCoverage = !showCoverage)}
			>
				{t('newsroom.moreCoverage', { count: item.coverage.length })}
				<Icon name="chevron-down" size={16} />
			</button>
		{/if}
	</div>

	{#if item.coverage.length > 0}
		<!-- Kept outside the body, so it opens as a row of its own under the card (see news.css) and the
			cover and title beside it stay where they are. -->
		<!-- eslint-disable svelte/no-navigation-without-resolve -->
		<ul
			class="news-coverage"
			id={coverageId}
			aria-label={t('newsroom.coverage')}
			hidden={!showCoverage}
		>
			{#each item.coverage as article (article.link)}
				<li>
					<a href={article.link} target="_blank" rel="noopener">
						{article.source}<span class="visually-hidden">{t('site.externalNewWindow')}</span>
					</a>
				</li>
			{/each}
		</ul>
		<!-- eslint-enable svelte/no-navigation-without-resolve -->
	{/if}
</article>
