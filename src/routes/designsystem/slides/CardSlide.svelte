<script lang="ts">
	import { resolve } from '$app/paths';
	import LogoMarquee from '#lib/components/LogoMarquee.svelte';
	import NewsCard from '#lib/components/NewsCard.svelte';
	import PaperCover from '#lib/components/PaperCover.svelte';
	import PaperRow from '#lib/components/PaperRow.svelte';
	import Tile from '#lib/components/Tile.svelte';
	import TileArt from '#lib/components/TileArt.svelte';
	import TileGroup from '#lib/components/TileGroup.svelte';
	import type { CoverTone } from '#lib/content/publications.server.ts';
	import { defaultLocale, localePrefix } from '#lib/i18n/locales.ts';
	import Block from '../Block.svelte';
	import type { PageData } from '../$types';

	let { data }: { data: PageData } = $props();

	const products = resolve(`${localePrefix(defaultLocale)}products/`);
	const tones: CoverTone[] = ['dark', 'light', 'accent'];

	let photoTile = $derived(data.tiles[0]);
</script>

<Block
	title="Tiles"
	note="<Tile> is a large link in a <TileGroup>: on the accent or a muted surface with <TileArt>, or over a photo that stays dark in every theme."
>
	<TileGroup label="Tile examples">
		<Tile
			href={products}
			tone="accent"
			label="01 / Accent"
			title="Lauren Hub"
			subtitle="tone accent"
		>
			{#snippet art()}<TileArt shape="layers" />{/snippet}
		</Tile>
		<Tile
			href={products}
			tone="muted"
			label="02 / Muted"
			title="Inspector Lauren"
			subtitle="tone muted"
		>
			{#snippet art()}<TileArt shape="rings" />{/snippet}
		</Tile>
		{#if photoTile}
			<Tile
				href={products}
				label="03 / Photo"
				title={photoTile.title}
				subtitle={photoTile.subtitle}
				image={{ src: photoTile.image, alt: '', position: photoTile.imagePosition }}
			/>
		{/if}
	</TileGroup>
</Block>

<Block
	title="News cards"
	note="<NewsCard> opens the original article in a new window; the whole card is the link. Related coverage opens as a row under the card."
>
	<div class="ds-stack">
		<p class="ds-subtitle">In a news grid</p>
		<ul class="news-grid">
			{#each data.news as item (item.slug)}
				<li><NewsCard {item} /></li>
			{/each}
		</ul>
		{#if data.featured}
			<p class="ds-subtitle">Featured: the lead story</p>
			<NewsCard item={data.featured} featured />
		{/if}
	</div>
</Block>

<Block
	title="Papers"
	note="<PaperRow> reads like a reference: kind and date, then title, authors and venue. <PaperCover> draws a cover from words and rings, in three tones."
>
	<div class="ds-stack">
		<ul class="paper-list">
			{#each data.papers as paper (paper.slug)}
				<PaperRow {paper} />
			{/each}
		</ul>
		<p class="ds-subtitle">Drawn covers, by tone</p>
		<div class="ds-covers">
			{#each tones as tone, index (tone)}
				{@const paper = data.papers[index % data.papers.length]}
				<PaperCover label="{tone} / 2026" topic={paper?.topic ?? 'Topic'} {tone} seed={tone} />
			{/each}
		</div>
	</div>
</Block>

<Block
	title="Logo marquee"
	note="<LogoMarquee> slides rows of partner logos in turns; hovering holds them still, and with less motion they wrap instead."
>
	<LogoMarquee rows={data.logoRows} />
</Block>
