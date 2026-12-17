<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		/** Label of the row that opens and closes the block. */
		summary: string;
		/** Smaller style for secondary notes. */
		compact?: boolean;
		open?: boolean;
		children: Snippet;
	};

	let { summary, compact = false, open = $bindable(false), children }: Props = $props();
</script>

<details class={['disclosure', compact && 'compact']} bind:open>
	<summary>{summary}</summary>
	<div class="disclosure-body">{@render children()}</div>
</details>
