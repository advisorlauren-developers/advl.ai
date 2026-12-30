<script lang="ts">
	import { resolve } from '$app/paths';
	import Button from '#lib/components/Button.svelte';
	import LeaderList from '#lib/components/LeaderList.svelte';
	import Link from '#lib/components/Link.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import PageMeta from '#lib/components/PageMeta.svelte';
	import Section from '#lib/components/Section.svelte';
	import { pageAddress } from '#lib/content/address.ts';
	import type { DetailPage } from '#lib/content/pages.server.ts';
	import { formatDate, t } from '#lib/i18n/index.ts';
	import { localePrefix } from '#lib/i18n/locales.ts';
	import type { PageProps } from './$types';

	// The whole company on one page: vision, milestones, team and careers, each a section the
	// header's menu jumps to. The text of vision, team and careers is in
	// `content/pages/<locale>.json` under "company/…"; the milestones and the leaders have
	// folders of their own in `content/`.
	let { data }: PageProps = $props();

	let home = $derived(resolve(localePrefix(data.locale)));
	/** Address of the page or part at `path` in this locale. */
	const to = (path: string) => `${home}${pageAddress(path)}`;
</script>

<PageMeta title={t('company.label')} description={data.vision.lead} />

{#snippet steps(part: DetailPage)}
	<ol class="steps">
		{#each part.flow?.steps ?? [] as step (step.title)}
			<li>
				<h3>{step.title}</h3>
				<p>{step.text}</p>
			</li>
		{/each}
	</ol>
{/snippet}

<!-- Vision opens the page. -->
<PageHeader
	id="vision"
	label={data.vision.label}
	title={data.vision.title}
	description={data.vision.lead}
/>

<Section label={data.vision.flow?.label} title={data.vision.flow?.title ?? data.vision.name}>
	{@render steps(data.vision)}
</Section>

<!-- Edit the list in `content/milestones/<locale>.json`. -->
<Section id="milestones" label={t('milestones.label')} title={t('milestones.title')}>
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
	<Link href={to('insights')}>{t('insights.label')}</Link>
</Section>

<!-- How the team works, then the leaders with their own portraits. -->
<Section id="team" label={data.team.label} title={data.team.title}>
	<p class="body-text">{data.team.lead}</p>
	{@render steps(data.team)}
	<h3 class="people-title">{t('team.leadership')}</h3>
	<p class="body-text">{t('team.description')}</p>
	<LeaderList leaders={data.leaders} />
</Section>

<Section id="careers" label={data.careers.label} title={data.careers.title} layout="split">
	<p class="body-text">{data.careers.lead}</p>
	{@render steps(data.careers)}
	<!-- The contact page reads the subject to preselect from the address. -->
	{#if data.careers.contact}
		<div class="section-links">
			<Button href="{home}contact/?topic={data.careers.contact.topic}" variant="accent">
				{data.careers.contact.label}
			</Button>
		</div>
	{/if}
</Section>
