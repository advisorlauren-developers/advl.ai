<script lang="ts">
	import type { Snippet } from 'svelte';
	import Eyebrow from './Eyebrow.svelte';

	type Props = {
		id?: string;
		/** Label in the top left corner. */
		label?: string;
		/** Small note in the top right corner. */
		note?: string;
		/** Heading content. Wrap a part in `<em>` to color it with the accent. */
		title: Snippet;
		lede?: string;
		/** Language of the heading and lede when it differs from the page's, such as "en". */
		lang?: string;
		/**
		 * Mark shown after the heading, such as the company logo. It takes the heading's place for a
		 * moment, then the heading comes back, over and over (see hero.css for the timing).
		 */
		logo?: Snippet;
		/** Links or buttons in the bottom left corner, under the heading. */
		actions?: Snippet;
		/**
		 * Silent video that loops behind the text. The poster, its first frame, shows until the
		 * video plays and stays for visitors who ask for less motion.
		 */
		video?: { src: string; poster: string };
	};

	let { id, label, note, title, lede, lang, logo, actions, video }: Props = $props();

	/** Start the video unless the visitor's settings ask for less motion. */
	function autoplay(element: HTMLVideoElement) {
		if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		// Browsers only start a video on their own when it is muted.
		element.muted = true;
		// Some still refuse, such as in power saving mode; the poster then stays.
		element.play().catch(() => {});
	}

	/**
	 * Plays the heading and logo again once the logo has gone, so they keep taking turns. Taking
	 * every animation off for a moment makes the browser start them all from the beginning.
	 */
	function repeat(event: AnimationEvent & { currentTarget: HTMLElement }) {
		// The logo's last animation, named in hero.css.
		if (event.animationName !== 'hero-logo-show') return;
		const stage = event.currentTarget;
		stage.classList.add('restart');
		// Reading the layout applies the change before the animations come back.
		void stage.offsetWidth;
		stage.classList.remove('restart');
	}
</script>

<!-- Over a video the hero takes the dark theme's colors, whatever theme the page uses. -->
<section class={['hero', video && 'video']} {id} data-theme={video ? 'dark' : undefined}>
	{#if video}
		<!-- Decorative: the heading says what the hero is about. -->
		<video
			class="hero-video"
			src={video.src}
			poster={video.poster}
			muted
			loop
			playsinline
			preload="none"
			disablepictureinpicture
			disableremoteplayback
			aria-hidden="true"
			{@attach autoplay}
		></video>
	{/if}
	{#if label || note}
		<div class="hero-top">
			{#if label}<Eyebrow marker>{label}</Eyebrow>{/if}
			{#if note}<span class="caption">{note}</span>{/if}
		</div>
	{/if}
	<!-- The heading and the logo share one place, so the buttons under them never move. -->
	<div class="hero-body" onanimationend={repeat}>
		<div class="hero-text" {lang}>
			<h1>{@render title()}</h1>
			{#if lede}<p class="lede">{lede}</p>{/if}
		</div>
		<!-- Decorative: the site header already names the company. -->
		{#if logo}<div class="hero-logo" aria-hidden="true">{@render logo()}</div>{/if}
	</div>
	{#if actions}
		<div class="hero-actions">{@render actions()}</div>
	{/if}
</section>
