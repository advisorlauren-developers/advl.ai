<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		/** Accessible name for the group of tiles. */
		label: string;
		children: Snippet;
	};

	let { label, children }: Props = $props();
</script>

<div class="tiles" role="group" aria-label={label}>
	{@render children()}
</div>
