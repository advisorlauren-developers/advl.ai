<script lang="ts">
	import type { CoverTone } from '#lib/content/publications.server.ts';

	// Papers have no photo, so their cards get a cover drawn from words and a pattern.
	type Props = {
		/** Small line at the top, such as "Journal / 2026". */
		label: string;
		/** Large words at the bottom, such as "Synthetic Data". */
		topic: string;
		tone: CoverTone;
		/** Picks the pattern, so each cover keeps its own one when items are added. */
		seed: string;
	};

	let { label, topic, tone, seed }: Props = $props();

	// Rings of turning ellipses: their radii, the turn between rings, and how far each ring drifts.
	const patterns = [
		{ rx: 93, ry: 22, turn: 6, drift: 2 },
		{ rx: 83, ry: 67, turn: 10, drift: 0 },
		{ rx: 90, ry: 44, turn: 4, drift: 1 },
		{ rx: 76, ry: 28, turn: 9, drift: 0 }
	];

	let pattern = $derived(
		patterns[[...seed].reduce((sum, char) => sum + char.charCodeAt(0), 0) % patterns.length]
	);
</script>

<!-- Decoration only: the title and byline under the cover carry the same words. -->
<div class={['news-cover', 'drawn', tone]} aria-hidden="true">
	<small>{label}</small>
	<strong>{topic}</strong>
	<svg viewBox="0 0 200 200" fill="none" stroke="currentColor" stroke-width="0.65">
		{#each { length: 19 }, ring (ring)}
			<ellipse
				cx="100"
				cy="100"
				rx={pattern.rx}
				ry={pattern.ry}
				transform="rotate({ring * pattern.turn} 100 100) translate({ring * pattern.drift} 0)"
			/>
		{/each}
	</svg>
</div>
