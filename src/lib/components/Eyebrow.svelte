<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAttributes } from 'svelte/elements';

	type Props = HTMLAttributes<HTMLSpanElement> & {
		/** Show the accent square in front of the label. */
		marker?: boolean;
		children: Snippet;
	};

	let { marker = false, class: className, children, ...rest }: Props = $props();
</script>

<span {...rest} class={['eyebrow', marker && 'marker', className]}>{@render children()}</span>
