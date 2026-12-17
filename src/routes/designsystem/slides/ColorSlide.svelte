<script lang="ts">
	import Block from '../Block.svelte';
	import type { PageData } from '../$types';

	let { data }: { data: PageData } = $props();

	// Shadows are shown with the shapes.
	let colorGroups = $derived(data.tokens.theme.filter((group) => group.title !== 'Shadows'));

	const themes = ['light', 'dark'] as const;

	/** A palette reference by its name alone, such as "gray-900" for var(--gray-900). */
	const short = (value: string) => value.replace(/var\(--([\w-]+)\)/g, '$1');
</script>

<Block
	title="Palette"
	note="Raw colors from palette.css. Components never use them directly; they read the theme tokens below, so a theme can change every color in one place."
>
	{#each data.tokens.palette as group (group.title)}
		<p class="ds-subtitle">{group.title}</p>
		<ul class="ds-swatches">
			{#each group.tokens as token (token.name)}
				<li>
					<span class="ds-chip" style:background="var({token.name})"></span>
					<code>{token.name}</code>
					<span class="ds-muted">{token.value}</span>
				</li>
			{/each}
		</ul>
	{/each}
</Block>

<Block
	title="Theme tokens"
	note="What components read, from theme.css. The dark theme sets only the tokens that change; the system theme follows the device's setting."
>
	<div class="ds-table-wrap">
		{#each colorGroups as group (group.title)}
			<table class="ds-table">
				<caption>{group.title}</caption>
				<thead>
					<tr>
						<th scope="col">Token</th>
						<th scope="col">Light</th>
						<th scope="col">Dark</th>
					</tr>
				</thead>
				<tbody>
					{#each group.tokens as token (token.name)}
						<tr>
							<td>
								<code>{token.name}</code>
								{#if token.note}<p>{token.note}</p>{/if}
							</td>
							{#each themes as theme (theme)}
								<td>
									<div class="ds-theme-cell" data-theme={theme}>
										<span class="ds-chip small" style:background="var({token.name})"></span>
										<span>
											<code>{short(token[theme].value)}</code>
											<small>{token[theme].color}</small>
										</span>
									</div>
								</td>
							{/each}
						</tr>
					{/each}
				</tbody>
			</table>
		{/each}
	</div>
</Block>
