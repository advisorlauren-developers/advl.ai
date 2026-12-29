<script lang="ts">
	import type { ClassValue } from 'svelte/elements';

	type Props = {
		/**
		 * The picture, cropped to fill the wide frame; `position` is the part to keep in view, like
		 * CSS object-position. Without a picture the frame holds its place, with a glint crossing it.
		 */
		image?: { src: string; alt: string; position?: string };
		/** Words at the bottom of a frame without a picture, such as what the picture will show. */
		caption?: string;
		class?: ClassValue;
	};

	let { image, caption, class: className }: Props = $props();
</script>

{#if image}
	<img
		class={['media', className]}
		src={image.src}
		alt={image.alt}
		loading="lazy"
		style:object-position={image.position}
	/>
{:else}
	<!-- An empty frame says nothing, so screen readers skip it unless it carries words. -->
	<div class={['media', 'blank', className]} aria-hidden={!caption}>{caption}</div>
{/if}
