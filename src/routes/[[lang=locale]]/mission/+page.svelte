<script lang="ts">
	import PageHeader from '#lib/components/PageHeader.svelte';
	import PageMeta from '#lib/components/PageMeta.svelte';
	import Section from '#lib/components/Section.svelte';
	import { t } from '#lib/i18n/index.ts';
	import type { PageProps } from './$types';

	// Edit the text in `content/mission/<locale>.json`.
	let { data }: PageProps = $props();
	let mission = $derived(data.mission);
</script>

<PageMeta title={t('mission.title')} description={mission.statement} />

<PageHeader title={t('mission.title')} description={mission.statement} />

<Section title={mission.cycle.title}>
	<p class="body-text">{mission.cycle.text}</p>
	<ol class="mission-cycle" style:--phase-count={mission.cycle.phases.length}>
		{#each mission.cycle.phases as phase, index (phase)}
			<li>
				<small>{String(index + 1).padStart(2, '0')}</small>
				{phase}
			</li>
		{/each}
	</ol>
	<p class="body-text">{mission.research}</p>
</Section>
