<script lang="ts">
	import PageHeader from '#lib/components/PageHeader.svelte';
	import PageMeta from '#lib/components/PageMeta.svelte';
	import PageNav from '#lib/components/PageNav.svelte';
	import StoryList from '#lib/components/StoryList.svelte';
	import { t } from '#lib/i18n/index.ts';
	import type { PageProps } from './$types';

	// Press articles and papers in one list. Each kind has a page of its own, a tab away.
	let { data }: PageProps = $props();
</script>

<PageMeta title={t('insights.label')} />

<PageNav nav={data.nav} />

<PageHeader label={t('insights.label')} title={t('insights.title')} />

<div class="section">
	<StoryList stories={data.stories} />
</div>
