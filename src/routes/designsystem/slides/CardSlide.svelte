<script lang="ts">
	import { resolve } from '$app/paths';
	import LogoMarquee from '#lib/components/LogoMarquee.svelte';
	import Tile from '#lib/components/Tile.svelte';
	import TileArt from '#lib/components/TileArt.svelte';
	import TileGroup from '#lib/components/TileGroup.svelte';
	import { defaultLocale, localePrefix } from '#lib/i18n/locales.ts';
	import Block from '../Block.svelte';
	import type { PageData } from '../$types';

	let { data }: { data: PageData } = $props();

	const physicalAi = resolve(`${localePrefix(defaultLocale)}physical-ai/`);

	let photoPage = $derived(data.photoPage);
</script>

<Block
	title="Tiles"
	note="<Tile> is a large link in a <TileGroup>: on the accent or a muted surface with <TileArt>, or over a photo that stays dark in every theme."
>
	<TileGroup label="Tile examples">
		<Tile
			href={physicalAi}
			tone="accent"
			label="Accent"
			title="LAUREN Studio"
			subtitle="tone accent"
		>
			{#snippet art()}<TileArt shape="layers" />{/snippet}
		</Tile>
		<Tile href={physicalAi} tone="muted" label="Muted" title="LAUREN Command" subtitle="tone muted">
			{#snippet art()}<TileArt shape="rings" />{/snippet}
		</Tile>
		{#if photoPage?.image}
			<Tile
				href={physicalAi}
				label="Photo"
				title={photoPage.name}
				subtitle={photoPage.tagline}
				image={{ src: photoPage.image.src, alt: '' }}
			/>
		{/if}
	</TileGroup>
</Block>

<Block
	title="Logo marquee"
	note="<LogoMarquee> slides rows of partner logos in turns; hovering holds them still, and with less motion they wrap instead."
>
	<LogoMarquee rows={data.logoRows} />
</Block>
