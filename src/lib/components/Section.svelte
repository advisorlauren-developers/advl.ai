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
		/** `subtle` puts the section on a tinted surface. */
		tone?: 'plain' | 'subtle';
		children: Snippet;
	};

	let {
		id,
		class: className,
		label,
		title,
		hideTitle = false,
		tone = 'plain',
		children
	}: Props = $props();
</script>

<section class={['section', tone === 'subtle' && 'subtle', className]} {id}>
	{#if label}<Eyebrow>{label}</Eyebrow>{/if}
	<h2 class={hideTitle ? 'visually-hidden' : 'section-title'}>{title}</h2>
	{@render children()}
</section>
