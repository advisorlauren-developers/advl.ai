<script lang="ts">
	import PageHeader from '#lib/components/PageHeader.svelte';
	import PageMeta from '#lib/components/PageMeta.svelte';
	import StoryList from '#lib/components/StoryList.svelte';
	import type { Story } from '#lib/content/insights.server.ts';
	import { t } from '#lib/i18n/index.ts';
	import type { PageProps } from './$types';

	// Press articles and papers in one list, each linking to its source. The buttons over the
	// list narrow it to one kind.
	let { data }: PageProps = $props();

	type Kind = 'all' | Story['kind'];
	const kinds: Kind[] = ['all', 'publications', 'newsroom'];

	let kind = $state<Kind>('all');
	let stories = $derived(
		kind === 'all' ? data.stories : data.stories.filter((story) => story.kind === kind)
	);
</script>

<PageMeta title={t('insights.label')} description={t('insights.lead')} />

<PageHeader title={t('insights.label')} description={t('insights.lead')} />

<div class="section">
	<div class="story-filters" role="group" aria-label={t('insights.filter')}>
		{#each kinds as option (option)}
			<button type="button" aria-pressed={option === kind} onclick={() => (kind = option)}>
				{t(`insights.kind.${option}`)}
			</button>
		{/each}
	</div>
	<!-- Tells a screen reader that the list changed after a button was pressed. -->
	<div aria-live="polite">
		<StoryList {stories} />
	</div>
</div>
