<script lang="ts">
	type Props = {
		/** `layers` is a stack of flat sheets; `rings` is a set of rotated orbits. */
		shape: 'layers' | 'rings';
	};

	let { shape }: Props = $props();

	// Both drawings repeat one outline fifteen times.
	const steps = Array.from({ length: 15 }, (_, step) => step);
</script>

{#if shape === 'layers'}
	<svg
		class="tile-art"
		aria-hidden="true"
		viewBox="0 -4 220 146"
		fill="none"
		stroke="currentColor"
		stroke-width="1.6"
	>
		{#each steps as step (step)}
			<path d="M20 0l90-24 90 24-90 24Z" transform="translate(0 {107 - step * 8})" />
		{/each}
	</svg>
{:else}
	<svg
		class="tile-art"
		aria-hidden="true"
		viewBox="0 -35 220 210"
		fill="none"
		stroke="currentColor"
		stroke-width="1.6"
	>
		{#each steps as step (step)}
			<ellipse cx="110" cy="70" rx="94" ry="32" transform="rotate({step * 12} 110 70)" />
		{/each}
	</svg>
{/if}
