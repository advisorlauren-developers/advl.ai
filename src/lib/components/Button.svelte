<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { HTMLAnchorAttributes, HTMLButtonAttributes } from 'svelte/elements';
	import Icon from './Icon.svelte';
	import type { IconName } from './icons.ts';

	type Shared = {
		size?: 'md' | 'lg';
		/**
		 * `accent` is the key action of a block. `secondary` is an outline that lets a photo or
		 * video behind it show through.
		 */
		variant?: 'secondary' | 'accent';
		/** Fill the width of the container. */
		block?: boolean;
		/** Icon shown after the label. */
		icon?: IconName;
		children: Snippet;
	};

	// With `href` it renders a link, otherwise a button.
	type Props = Shared &
		(({ href: string } & HTMLAnchorAttributes) | ({ href?: undefined } & HTMLButtonAttributes));

	let {
		size = 'md',
		variant,
		block = false,
		icon,
		class: className,
		children,
		...rest
	}: Props = $props();

	let classes = $derived(['btn', variant, size === 'lg' && 'lg', block && 'block', className]);
</script>

{#snippet content()}
	<span>{@render children()}</span>
	{#if icon}<Icon name={icon} />{/if}
{/snippet}

{#if rest.href !== undefined}
	<a {...rest} class={classes}>{@render content()}</a>
{:else}
	<button type="button" {...rest} class={classes}>{@render content()}</button>
{/if}
