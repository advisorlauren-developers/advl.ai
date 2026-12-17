<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		id?: string;
		/** Shown as written, so pass it with any leading zero: "01". */
		number: string;
		title: string;
		children: Snippet;
	};

	let { id, number, title, children }: Props = $props();
</script>

<article class="numbered-item" {id}>
	<h3><small>{number}</small> <span>{title}</span></h3>
	<div>{@render children()}</div>
</article>
