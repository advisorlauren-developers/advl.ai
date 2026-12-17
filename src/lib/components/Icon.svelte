<script lang="ts">
	import { iconPaths, isSolidIcon, solidIcons, type IconName } from './icons.ts';

	type Props = {
		name: IconName;
		/** Width and height in pixels. */
		size?: number;
	};

	let { name, size = 19 }: Props = $props();

	const maskId = $props.id();

	let solid = $derived(isSolidIcon(name) ? solidIcons[name] : undefined);
	let stroke = $derived(isSolidIcon(name) ? undefined : iconPaths[name]);
</script>

<!-- Icons are decorative; the surrounding control carries the accessible name. -->
{#if solid}
	<svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24">
		<!-- White keeps the shape and black cuts it away. -->
		<mask id={maskId}>
			<path d={solid.shape} fill="white" />
			<path d={solid.areas} fill="black" />
			{#each solid.lines as line (line.d)}
				<path
					d={line.d}
					fill="none"
					stroke="black"
					stroke-linecap="round"
					stroke-width={line.width}
				/>
			{/each}
		</mask>
		<path d={solid.shape} fill="currentColor" mask="url(#{maskId})" />
	</svg>
{:else}
	<svg
		aria-hidden="true"
		width={size}
		height={size}
		viewBox="0 0 24 24"
		fill="none"
		stroke="currentColor"
		stroke-linecap="round"
		stroke-linejoin="round"
		stroke-width="1.65"
	>
		<path d={stroke} />
	</svg>
{/if}
