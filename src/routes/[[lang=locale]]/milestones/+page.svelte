<script lang="ts">
	import PageHeader from '#lib/components/PageHeader.svelte';
	import PageMeta from '#lib/components/PageMeta.svelte';
	import PageNav from '#lib/components/PageNav.svelte';
	import { formatDate, t } from '#lib/i18n/index.ts';
	import type { PageProps } from './$types';

	// Edit the list in `content/milestones/<locale>.json`.
	let { data }: PageProps = $props();
</script>

<PageMeta title={t('milestones.title')} description={t('milestones.description')} />

<PageNav nav={data.nav} />

<PageHeader title={t('milestones.title')} description={t('milestones.description')} />

<div class="section">
	<ol class="timeline">
		{#each data.milestones as milestone (milestone.date)}
			<li>
				<time datetime={milestone.date}>{formatDate(milestone.date)}</time>
				<ul>
					{#each milestone.events as event (event)}
						<li>{event}</li>
					{/each}
				</ul>
			</li>
		{/each}
	</ol>
</div>
