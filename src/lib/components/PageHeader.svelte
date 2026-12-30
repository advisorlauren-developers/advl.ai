<script lang="ts">
	import type { Snippet } from 'svelte';
	import Eyebrow from './Eyebrow.svelte';

	type Props = {
		/** Names the block, where a link elsewhere jumps to it as to a section. */
		id?: string;
		/** Small label above the title, such as the part of the site the page is in. */
		label?: string;
		title: string;
		/** A short line under the title, such as a product's tagline. */
		tagline?: string;
		/** Short paragraph under the title. */
		description?: string;
		/** A picture across the page's width under the text, such as `Media`. */
		media?: Snippet;
		/** Extra lines under the title, such as a date. */
		children?: Snippet;
	};

	let { id, label, title, tagline, description, media, children }: Props = $props();

	// A title that is a whole sentence already ends in its own mark.
	let closed = $derived(/[.?!]$/.test(title));
</script>

<header class="page-header" {id}>
	<div class="page-header-text">
		{#if label}<Eyebrow>{label}</Eyebrow>{/if}
		<!-- The accent dot is decoration, so screen readers skip it. -->
		<h1>
			{title}{#if !closed}<span class="page-header-dot" aria-hidden="true">.</span>{/if}
		</h1>
		{#if tagline}<p class="page-header-tagline">{tagline}</p>{/if}
		{#if description}<p class="page-header-lede">{description}</p>{/if}
		{@render children?.()}
	</div>
	{@render media?.()}
</header>
