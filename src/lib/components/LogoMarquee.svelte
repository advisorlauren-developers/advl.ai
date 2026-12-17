<script lang="ts">
	type Logo = { src: string; width: number; height: number; alt: string };

	/** Each row slides on its own; every other row runs the opposite way. */
	let { rows }: { rows: Logo[][] } = $props();

	// Short rows repeat until a pass has this many tiles, so no gap shows even on very wide screens.
	const minimumTiles = 12;

	let tracks = $derived(
		rows.map((row) =>
			Array.from({ length: Math.ceil(minimumTiles / row.length) }, (_, pass) =>
				row.map((logo) => ({ ...logo, id: `${pass}-${logo.src}`, repeat: pass > 0 }))
			).flat()
		)
	);
</script>

<div class="logo-marquee">
	<!-- Screen readers get each name once; the rows below repeat logos to loop. -->
	<ul class="visually-hidden">
		{#each rows.flat() as logo (logo.src)}
			<li>{logo.alt}</li>
		{/each}
	</ul>
	{#each tracks as track, index (track[0].id)}
		<div class="logo-marquee-viewport" aria-hidden="true">
			<div
				class={['logo-marquee-track', index % 2 === 1 && 'reverse']}
				style:--logo-count={track.length}
			>
				<!-- Two identical passes in a row, so the loop has no seam. -->
				{#each [false, true] as copy (copy)}
					<div class="logo-marquee-list">
						{#each track as logo (logo.id)}
							<div class={['logo-marquee-tile', (copy || logo.repeat) && 'repeat']}>
								<img
									class="logo-marquee-logo"
									src={logo.src}
									alt=""
									width={logo.width}
									height={logo.height}
									style:--logo-ratio={logo.width / logo.height}
									loading="lazy"
									decoding="async"
								/>
							</div>
						{/each}
					</div>
				{/each}
			</div>
		</div>
	{/each}
</div>
