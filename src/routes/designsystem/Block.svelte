<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		title: string;
		/** A line on when or how to use what follows. */
		note?: string;
		children: Snippet;
	};

	let { title, note, children }: Props = $props();
</script>

<!-- One topic on a slide, under a rule like the blocks on the site's pages. -->
<section class="ds-block">
	<h3 class="ds-block-title">{title}</h3>
	{#if note}<p class="ds-block-note">{note}</p>{/if}
	<div class="ds-block-body">{@render children()}</div>
</section>
