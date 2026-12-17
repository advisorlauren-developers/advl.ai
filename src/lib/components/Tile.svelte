<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		href: string;
		/** Background of a tile without a photo. */
		tone?: 'accent' | 'muted';
		/** Short tag in the top corner, such as "01 / R&D". */
		label: string;
		title: string;
		subtitle?: string;
		/**
		 * Photo that fills the tile; it replaces the tone. Leave `alt` empty when the title already
		 * says what the photo shows. `position` keeps a part of the photo in view when the tile
		 * crops it, as in CSS `object-position`.
		 */
		image?: { src: string; alt: string; position?: string };
		/** Decorative artwork behind the text, such as `TileArt`. */
		art?: Snippet;
	};

	let { href, tone = 'accent', label, title, subtitle, image, art }: Props = $props();
</script>

<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- the caller passes a ready-to-use href -->
<a {href} class={['tile', image ? 'image' : tone === 'muted' && 'muted']}>
	{#if image}
		<img src={image.src} alt={image.alt} loading="lazy" style:object-position={image.position} />
	{:else}
		{@render art?.()}
	{/if}
	<span class="eyebrow">{label}</span>
	<div>
		<strong class="tile-title">{title}</strong>
		{#if subtitle}<span>{subtitle}</span>{/if}
	</div>
</a>
