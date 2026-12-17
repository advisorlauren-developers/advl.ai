<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes } from 'svelte/elements';
	import Icon from './Icon.svelte';
	import type { IconName } from './icons.ts';

	type Props = HTMLAnchorAttributes & {
		href: string;
		/**
		 * Default is a standalone link. `underline` adds a rule below it,
		 * `display` is the large size, and `text` sits inside running text.
		 */
		variant?: 'underline' | 'display' | 'text';
		/** Icon shown after the label. */
		icon?: IconName;
		children: Snippet;
	};

	let { variant, icon, class: className, children, ...rest }: Props = $props();
</script>

<a {...rest} class={['link', variant, className]}>
	<span>{@render children()}</span>
	{#if icon}<Icon name={icon} />{/if}
</a>
