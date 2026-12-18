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

<!-- Each line of work gets its own labeled section and cycle, so the two never read as one. -->
{#each mission.sections as section (section.title)}
	<Section label={section.label} title={section.title}>
		<p class="body-text">{section.text}</p>
		<ol class="mission-cycle" style:--phase-count={section.phases.length}>
			{#each section.phases as phase, index (phase)}
				<li>
					<small>{String(index + 1).padStart(2, '0')}</small>
					{phase}
				</li>
			{/each}
		</ol>
		{#if section.closing}<p class="body-text">{section.closing}</p>{/if}
	</Section>
{/each}
