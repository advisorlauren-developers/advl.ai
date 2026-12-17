<script lang="ts">
	import Block from '../Block.svelte';
	import TokenName from '../TokenName.svelte';
	import type { PageData } from '../$types';

	let { data }: { data: PageData } = $props();

	let shadows = $derived(
		data.tokens.theme.find((group) => group.title === 'Shadows')?.tokens ?? []
	);

	const themes = ['light', 'dark'] as const;

	/** How to draw a size token, by what it sizes. */
	function kindOf(name: string) {
		if (name.startsWith('--control')) return 'height';
		if (name.startsWith('--radius')) return 'corner';
		if (name === '--border-width') return 'line';
		if (name.startsWith('--transition')) return 'motion';
		return 'width';
	}
</script>

{#each data.tokens.size as group (group.title)}
	<Block title={group.title} note={group.note}>
		<div class="ds-rows">
			{#each group.tokens as token (token.name)}
				{@const kind = kindOf(token.name)}
				<div class="ds-row">
					<TokenName {token} />
					{#if kind === 'height'}
						<div class="ds-control" style:height="var({token.name})">Control</div>
					{:else if kind === 'corner'}
						<div class="ds-corner" style:border-radius="var({token.name})"></div>
					{:else if kind === 'line'}
						<div class="ds-line" style:height="var({token.name})"></div>
					{:else if kind === 'motion'}
						<!-- Hovering or focusing it plays the motion. -->
						<button class="ds-motion" type="button" aria-label="Play {token.name}">
							<span style:transition="left var({token.name})"></span>
						</button>
					{:else}
						<div class="ds-measure" style:width="var({token.name})"></div>
					{/if}
				</div>
			{/each}
		</div>
	</Block>
{/each}

<Block
	title="Shadows"
	note="Theme tokens for things that float: menus use the popover shadow, the phone menu panel the panel shadow."
>
	<div class="ds-shadows">
		{#each shadows as token (token.name)}
			{#each themes as theme (theme)}
				<div class="ds-shadow" data-theme={theme}>
					<div style:box-shadow="var({token.name})">{token.name} · {theme}</div>
				</div>
			{/each}
		{/each}
	</div>
</Block>

<Block
	title="Breakpoints"
	note="Written as numbers in each media query, since custom properties cannot be used there."
>
	<div class="ds-rows">
		{#each data.tokens.breakpoints as { width, note } (width)}
			<div class="ds-row">
				<div class="ds-token"><code>max-width: {width}</code></div>
				<p>{note[0].toUpperCase() + note.slice(1)}</p>
			</div>
		{/each}
	</div>
</Block>
