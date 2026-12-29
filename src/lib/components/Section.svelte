<script lang="ts">
	import type { Snippet } from 'svelte';
	import type { ClassValue } from 'svelte/elements';
	import Eyebrow from './Eyebrow.svelte';

	type Props = {
		id?: string;
		/** Extra classes for a section with its own layout. */
		class?: ClassValue;
		/** Small label above the title. */
		label?: string;
		title: string;
		/** Keeps the title for screen readers only, when the content speaks for itself. */
		hideTitle?: boolean;
		/**
		 * `split` keeps the label and title at the left edge and moves the content into the wide
		 * column to their right; a picture there fills that column. By default the content takes
		 * the full width, as card grids need.
		 */
		layout?: 'wide' | 'split';
		/**
		 * `subtle` puts the section on a tinted surface. `dark` puts it on a dark one with the dark
		 * theme's colors, whatever theme the page uses.
		 */
		tone?: 'plain' | 'subtle' | 'dark';
		children: Snippet;
	};

	let {
		id,
		class: className,
		label,
		title,
		hideTitle = false,
		layout = 'wide',
		tone = 'plain',
		children
	}: Props = $props();
</script>

<section
	class={['section', layout === 'split' && 'split', tone !== 'plain' && tone, className]}
	{id}
	data-theme={tone === 'dark' ? 'dark' : undefined}
>
	{#if label}<Eyebrow>{label}</Eyebrow>{/if}
	<h2 class={hideTitle ? 'visually-hidden' : 'section-title'}>{title}</h2>
	{@render children()}
</section>
