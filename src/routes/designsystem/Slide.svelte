<script lang="ts">
	import type { Snippet } from 'svelte';
	import Eyebrow from '#lib/components/Eyebrow.svelte';
	import { slides } from './slides.ts';

	type Props = {
		/** Place in `slides`, counted from 0. The first slide is the cover: its title heads the page. */
		index: number;
		children: Snippet;
	};

	let { index, children }: Props = $props();

	let slide = $derived(slides[index]);
	let cover = $derived(index === 0);

	const pad = (value: number) => String(value).padStart(2, '0');
</script>

<!-- Each slide scrolls on its own, so a long one never pushes the others down. -->
<section
	class="ds-slide"
	id={slide.id}
	aria-labelledby="{slide.id}-title"
	aria-roledescription="slide"
>
	<header class={['ds-slide-head', cover && 'cover']}>
		<Eyebrow marker>{pad(index + 1)} / {pad(slides.length)}</Eyebrow>
		<svelte:element this={cover ? 'h1' : 'h2'} id="{slide.id}-title">
			{slide.title}<span class="page-header-dot" aria-hidden="true">.</span>
		</svelte:element>
		<p class="lede">{slide.summary}</p>
	</header>
	{@render children()}
</section>
