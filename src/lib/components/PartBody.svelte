<script lang="ts">
	import { resolve } from '$app/paths';
	import type { Snippet } from 'svelte';
	import { pageAddress } from '#lib/content/address.ts';
	import type { DetailPage } from '#lib/content/pages.server.ts';
	import { currentLocale, localePrefix } from '#lib/i18n/index.ts';
	import Media from './Media.svelte';

	type Props = {
		/** A product or a case study. */
		part: DetailPage;
		/** A button of the part's own at its end, such as one that opens a demo. */
		actions?: Snippet;
	};

	let { part, actions }: Props = $props();

	let home = $derived(resolve(localePrefix(currentLocale())));
</script>

<!--
	Everything under the heading of a part of a page: the intro, a picture, the steps and a closer
	look. The caller writes the heading, which is the part's name. The addresses start from
	`home`, which is resolved.
-->
<div class="part">
	{#if part.tagline}<p class="section-tagline">{part.tagline}</p>{/if}
	{#if part.title !== part.name}<p class="part-statement">{part.title}</p>{/if}
	<p class="body-text">{part.lead}</p>
	<!-- Without a picture yet, the frame holds the place of one that is still to come. -->
	<Media image={part.image} />

	{#if part.flow}
		{#if part.flow.title}<h3 class="part-title">{part.flow.title}</h3>{/if}
		<ol class="steps">
			{#each part.flow.steps as step (step.title)}
				<li>
					<h4>
						{#if step.page}
							<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
							<a href="{home}{pageAddress(step.page)}">{step.title}</a>
						{:else}
							{step.title}
						{/if}
					</h4>
					<p>{step.text}</p>
				</li>
			{/each}
		</ol>
	{/if}

	{#if part.detail}
		<h3 class="part-title">{part.detail.title}</h3>
		<p class="body-text">{part.detail.text}</p>
	{/if}

	{#if actions}<div class="section-links">{@render actions()}</div>{/if}
</div>
