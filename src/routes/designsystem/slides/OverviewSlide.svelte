<script lang="ts">
	import { slides } from '../slides.ts';
	import type { PageData } from '../$types';

	type Props = { data: PageData; go: (index: number) => void };

	let { data, go }: Props = $props();

	let facts = $derived([
		{ label: 'Version', value: data.version },
		{ label: 'Themes', value: 'Light · Dark · System' },
		{ label: 'Typefaces', value: 'System sans · Mono' },
		{ label: 'Breakpoints', value: data.tokens.breakpoints.map(({ width }) => width).join(' · ') },
		{ label: 'Styles', value: 'src/lib/styles' },
		{ label: 'Components', value: 'src/lib/components' }
	]);
</script>

<dl class="ds-facts">
	{#each facts as fact (fact.label)}
		<div>
			<dt>{fact.label}</dt>
			<dd>{fact.value}</dd>
		</div>
	{/each}
</dl>

<p class="ds-subtitle" style:margin-top="var(--space-xl)">Contents</p>
<ul class="ds-contents">
	{#each slides.slice(1) as slide, index (slide.id)}
		<li>
			<button type="button" onclick={() => go(index + 1)}>
				<code>{String(index + 2).padStart(2, '0')}</code>
				<strong>{slide.title}</strong>
				<span>{slide.summary}</span>
			</button>
		</li>
	{/each}
</ul>

<p class="ds-hint">
	Swipe sideways, press <kbd>←</kbd> <kbd>→</kbd>, or use the arrows at the top. Styles load in
	order: tokens, themes, base, then components. Nothing links here; open it at
	<code>/designsystem/</code>.
</p>
