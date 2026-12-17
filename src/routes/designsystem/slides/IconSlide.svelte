<script lang="ts">
	import favicon from '#lib/assets/favicon.svg';
	import Icon from '#lib/components/Icon.svelte';
	import { iconPaths, solidIcons, type IconName } from '#lib/components/icons.ts';
	import Logo from '#lib/components/Logo.svelte';
	import Block from '../Block.svelte';

	// Every icon the set has, so a new one shows here as soon as it is added.
	const icons = [
		...Object.keys(iconPaths).map((name) => ({ name: name as IconName, kind: 'Stroke' })),
		...Object.keys(solidIcons).map((name) => ({ name: name as IconName, kind: 'Solid' }))
	];

	const sizes = [16, 19, 24, 32];
	const themes = ['light', 'dark'] as const;
</script>

<Block
	title="Icons"
	note="<Icon name size> draws a 24px grid in the text color with a 1.65 stroke. Solid marks cut their details out of a filled shape. Icons are decorative; the button or link around them carries the name."
>
	<ul class="ds-icons">
		{#each icons as { name, kind } (name)}
			<li>
				<Icon {name} size={28} />
				<code>{name}</code>
				<small>{kind}</small>
			</li>
		{/each}
	</ul>
</Block>

<Block title="Sizes" note="19px by default; 16 to 18px in small controls, larger in display links.">
	<div class="ds-rows">
		{#each sizes as size (size)}
			<div class="ds-row">
				<div class="ds-token"><code>size={size}</code></div>
				<div style:display="flex" style:gap="18px" style:align-items="center">
					<Icon name="arrow-right" {size} />
					<Icon name="globe" {size} />
					<Icon name="view-grid" {size} />
					<Icon name="google-scholar" {size} />
				</div>
			</div>
		{/each}
	</div>
</Block>

<Block
	title="Logo"
	note="<Logo> is drawn in the text color, so it turns white on dark surfaces. Its parts are named, so the home hero can draw it in. The favicon is the mark alone."
>
	<div class="ds-logos">
		{#each themes as theme (theme)}
			<div data-theme={theme}><Logo /></div>
		{/each}
		<div><img src={favicon} alt="The Advisor Lauren mark used as the favicon" /></div>
	</div>
</Block>
