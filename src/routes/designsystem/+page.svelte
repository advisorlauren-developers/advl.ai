<script lang="ts">
	import './designsystem.css';
	import { onMount } from 'svelte';
	import { replaceState } from '$app/navigation';
	import Icon from '#lib/components/Icon.svelte';
	import Logo from '#lib/components/Logo.svelte';
	import Slide from './Slide.svelte';
	import { slides } from './slides.ts';
	import CardSlide from './slides/CardSlide.svelte';
	import ColorSlide from './slides/ColorSlide.svelte';
	import ContentSlide from './slides/ContentSlide.svelte';
	import ControlSlide from './slides/ControlSlide.svelte';
	import IconSlide from './slides/IconSlide.svelte';
	import OverviewSlide from './slides/OverviewSlide.svelte';
	import PatternSlide from './slides/PatternSlide.svelte';
	import SpaceSlide from './slides/SpaceSlide.svelte';
	import TypeSlide from './slides/TypeSlide.svelte';
	import type { PageProps } from './$types';

	/*
	 * A design system reference that nothing links to: it is reached only by typing /designsystem/.
	 * Its slides sit side by side; a swipe, the arrow keys or the buttons at the top move between them.
	 */
	let { data }: PageProps = $props();

	// Previews the whole page in a theme. The site itself uses the light theme.
	const themes = ['light', 'dark', 'system'] as const;
	let theme = $state<(typeof themes)[number]>('light');

	let track: HTMLElement;
	let current = $state(0);
	let frame = 0;

	function go(index: number) {
		const target = Math.max(0, Math.min(slides.length - 1, index));
		const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
		track.scrollTo({ left: target * track.clientWidth, behavior: still ? 'instant' : 'smooth' });
	}

	// The slide in view is the one that covers most of the track.
	function findCurrent() {
		frame = 0;
		const index = Math.round(track.scrollLeft / track.clientWidth);
		if (index === current || !slides[index]) return;
		current = index;
		// The address names the slide, so a reload or a shared link opens it. Only the hash
		// changes, so there is no route to resolve.
		// eslint-disable-next-line svelte/no-navigation-without-resolve
		void replaceState(`#${slides[index].id}`, {});
	}

	// On narrow screens the slide buttons scroll; keep the current one in view. Only their row
	// scrolls: scrollIntoView would stop the slides' own smooth scroll halfway.
	function reveal(button: HTMLElement) {
		const row = button.parentElement;
		if (!row) return;
		const box = button.getBoundingClientRect();
		const view = row.getBoundingClientRect();
		if (box.left < view.left) row.scrollLeft += box.left - view.left;
		else if (box.right > view.right) row.scrollLeft += box.right - view.right;
	}

	// Scroll events come faster than frames, so check once per frame.
	function onscroll() {
		frame ||= requestAnimationFrame(findCurrent);
	}

	function onkeydown(event: KeyboardEvent) {
		if (event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
		const step = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : 0;
		if (step === 0) return;
		event.preventDefault();
		go(current + step);
	}

	onMount(() => {
		// Open the slide the address names. The address is already right, so it is left alone.
		const index = slides.findIndex((slide) => `#${slide.id}` === location.hash);
		if (index > 0) {
			current = index;
			track.scrollLeft = index * track.clientWidth;
		}
	});
</script>

<svelte:head>
	<title>Design system | Advisor Lauren</title>
	<!-- Only for the team: search engines leave it out. -->
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

<svelte:window {onkeydown} />

<div class="ds" data-theme={theme}>
	<header class="ds-bar">
		<p class="ds-brand"><Logo /> <span>Design system</span></p>

		<nav class="ds-tabs" aria-label="Slides">
			{#each slides as slide, index (slide.id)}
				<button
					type="button"
					aria-current={index === current ? 'true' : undefined}
					onclick={() => go(index)}
					{@attach index === current && reveal}
				>
					<small>{String(index + 1).padStart(2, '0')}</small>{slide.title}
				</button>
			{/each}
		</nav>

		<div class="ds-tools">
			<!-- The same frame as the newsroom's view switch, with words instead of icons. -->
			<div class="view-switch ds-theme" role="group" aria-label="Theme">
				{#each themes as option (option)}
					<button type="button" aria-pressed={theme === option} onclick={() => (theme = option)}>
						{option[0].toUpperCase() + option.slice(1)}
					</button>
				{/each}
			</div>
			<div class="ds-pager">
				<button
					type="button"
					aria-label="Previous slide"
					disabled={current === 0}
					onclick={() => go(current - 1)}
				>
					<Icon name="arrow-right" size={17} />
				</button>
				<span aria-live="polite">{current + 1} / {slides.length}</span>
				<button
					type="button"
					aria-label="Next slide"
					disabled={current === slides.length - 1}
					onclick={() => go(current + 1)}
				>
					<Icon name="arrow-right" size={17} />
				</button>
			</div>
		</div>
	</header>

	<!-- In the order of `slides`, which names and numbers them. -->
	<main class="ds-track" bind:this={track} {onscroll}>
		<Slide index={0}><OverviewSlide {data} {go} /></Slide>
		<Slide index={1}><ColorSlide {data} /></Slide>
		<Slide index={2}><TypeSlide {data} /></Slide>
		<Slide index={3}><SpaceSlide {data} /></Slide>
		<Slide index={4}><IconSlide /></Slide>
		<Slide index={5}><ControlSlide /></Slide>
		<Slide index={6}><ContentSlide /></Slide>
		<Slide index={7}><CardSlide {data} /></Slide>
		<Slide index={8}><PatternSlide {data} /></Slide>
	</main>
</div>
