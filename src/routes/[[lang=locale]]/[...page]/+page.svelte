<script lang="ts">
	import { resolve } from '$app/paths';
	import Media from '#lib/components/Media.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import PageMeta from '#lib/components/PageMeta.svelte';
	import PartBody from '#lib/components/PartBody.svelte';
	import Section from '#lib/components/Section.svelte';
	import { pageAddress, partId } from '#lib/content/address.ts';
	import { localePrefix } from '#lib/i18n/locales.ts';
	import type { PageProps } from './$types';

	// A product line or a platform. Edit the text in
	// `content/pages/<locale>.json`. The page's parts, such as the products of a line, follow its
	// steps as sections, so the whole line reads on one page.
	let { data }: PageProps = $props();
	let detail = $derived(data.detail);

	let home = $derived(resolve(localePrefix(data.locale)));
	/** Address of the page or part at `path` in this locale. */
	const to = (path: string) => `${home}${pageAddress(path)}`;
</script>

<PageMeta title={detail.name} description={detail.lead} />

{#snippet picture()}
	<Media image={detail.image} />
{/snippet}

<PageHeader
	label={detail.label}
	title={detail.title}
	tagline={detail.tagline}
	description={detail.lead}
	media={picture}
/>

<!-- A page that only introduces its parts has no steps of its own. -->
{#if detail.flow}
	<Section label={detail.flow.label} title={detail.flow.title ?? detail.name}>
		<ol class="steps">
			{#each detail.flow.steps as step (step.title)}
				<li>
					<h3>
						{#if step.page}
							<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- `to` starts from a resolved address -->
							<a href={to(step.page)}>{step.title}</a>
						{:else}
							{step.title}
						{/if}
					</h3>
					<p>{step.text}</p>
				</li>
			{/each}
		</ol>
	</Section>
{/if}

<!-- Each part in full, under its name. The header's menu jumps to these sections. -->
{#each data.parts as part (part.path)}
	<Section id={partId(part.path)} label={part.label} title={part.name} layout="split">
		<PartBody {part} />
	</Section>
{/each}

<!-- The page closes on a closer look that holds for all of its parts. -->
{#if detail.detail}
	<Section label={detail.detail.label} title={detail.detail.title} layout="split">
		<p class="body-text">{detail.detail.text}</p>
	</Section>
{/if}
