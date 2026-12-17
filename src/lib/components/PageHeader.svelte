<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		title: string;
		/** Short paragraph under the title. */
		description?: string;
		/**
		 * Photo that fills the header behind the text, such as a group photo. The header keeps its
		 * size, crops the photo to fit and takes the dark theme's colors. `position` is the part to
		 * keep in view, like CSS object-position.
		 */
		image?: { src: string; alt: string; position?: string };
		/** Extra lines under the title, such as a date. */
		children?: Snippet;
	};

	let { title, description, image, children }: Props = $props();
</script>

<!-- Over a photo the header takes the dark theme's colors, whatever theme the page uses. -->
<header class={['page-header', image && 'photo']} data-theme={image ? 'dark' : undefined}>
	<!-- The accent dot is decoration, so screen readers skip it. -->
	<h1>{title}<span class="page-header-dot" aria-hidden="true">.</span></h1>
	{#if description}<p class="page-header-lede">{description}</p>{/if}
	{@render children?.()}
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
