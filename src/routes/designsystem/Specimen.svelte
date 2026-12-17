<script lang="ts">
	import type { Snippet } from 'svelte';

	type Props = {
		/** How to use it in code, such as `<Button variant="secondary">`. */
		name: string;
		note?: string;
		/** Takes the whole row, for wide components such as cards. */
		wide?: boolean;
		/** `photo` shows it over the hero picture, as outline buttons are used. */
		tone?: 'plain' | 'subtle' | 'photo';
		children: Snippet;
	};

	let { name, note, wide = false, tone = 'plain', children }: Props = $props();
</script>

<!-- A live example over a caption with its name in code. -->
<figure class={['ds-specimen', wide && 'wide']}>
	<div class={['ds-specimen-stage', tone]} data-theme={tone === 'photo' ? 'dark' : undefined}>
		{@render children()}
	</div>
	<figcaption>
		<code>{name}</code>
		{#if note}<span>{note}</span>{/if}
	</figcaption>
</figure>
