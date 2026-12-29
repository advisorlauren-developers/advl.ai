<script lang="ts">
	import type { Story } from '#lib/content/insights.server.ts';
	import { formatDate, t } from '#lib/i18n/index.ts';

	let { stories }: { stories: Story[] } = $props();
</script>

<!--
	Press articles and papers as rows: the kind, the title and the date. A title may be in a
	fallback language, so each row marks the language it is written in.
-->
<ul class="stories">
	{#each stories as story (`${story.kind}/${story.slug}`)}
		<li lang={story.locale}>
			<b>{t(`insights.kind.${story.kind}`)}</b>
			<!-- An article or a paper on another site, so there is no route to resolve. -->
			<!-- It opens in a new window, so the visitor keeps their place in the list. -->
			<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
			<a href={story.link} target="_blank" rel="noopener">
				{story.title}<span class="visually-hidden">{t('site.externalNewWindow')}</span>
			</a>
			<time datetime={story.date}>{formatDate(story.date)}</time>
		</li>
	{/each}
</ul>
