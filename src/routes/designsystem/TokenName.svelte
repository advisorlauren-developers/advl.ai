<script lang="ts">
	import type { Token } from './tokens.server.ts';

	let { token }: { token: Token } = $props();
</script>

<!-- A token's name, its value, and the values that replace it on narrower screens. -->
<div class="ds-token">
	<code>{token.name}</code>
	<span>{token.value}</span>
	{#each token.narrow as { width, value } (width)}
		<small>≤{width}: {value}</small>
	{/each}
</div>
