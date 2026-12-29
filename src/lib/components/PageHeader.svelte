<script lang="ts">
	import type { Snippet } from 'svelte';
	import Eyebrow from './Eyebrow.svelte';

	type Props = {
		/** Small label above the title, such as the part of the site the page is in. */
		label?: string;
		title: string;
		/** A short line under the title, such as a product's tagline. */
		tagline?: string;
		/** Short paragraph under the title. */
		description?: string;
		/** Buttons or links under the text. */
		actions?: Snippet;
		/** A picture across the page's width under the text, such as `Media`. */
		media?: Snippet;
		/**
		 * Wide photo under the text, such as a group photo. It is cropped to its frame; `position`
		 * is the part to keep in view, like CSS object-position.
		 */
		image?: { src: string; alt: string; position?: string };
		/** Extra lines under the title, such as a date. */
		children?: Snippet;
	};

	let { label, title, tagline, description, actions, media, image, children }: Props = $props();

	// A title that is a whole sentence already ends in its own mark.
	let closed = $derived(/[.?!]$/.test(title));
</script>

<header class="page-header">
	<div class="page-header-text">
		{#if label}<Eyebrow>{label}</Eyebrow>{/if}
		<!-- The accent dot is decoration, so screen readers skip it. -->
		<h1>
			{title}{#if !closed}<span class="page-header-dot" aria-hidden="true">.</span>{/if}
		</h1>
		{#if tagline}<p class="page-header-tagline">{tagline}</p>{/if}
		{#if description}<p class="page-header-lede">{description}</p>{/if}
		{@render children?.()}
		{#if actions}<div class="page-header-actions">{@render actions()}</div>{/if}
	</div>
	{@render media?.()}
	{#if image}
		<img
			class="page-header-image"
			src={image.src}
			alt={image.alt}
			style:object-position={image.position}
			fetchpriority="high"
		/>
	{/if}
</header>
