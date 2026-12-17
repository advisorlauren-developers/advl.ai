<script lang="ts">
	import Eyebrow from '#lib/components/Eyebrow.svelte';
	import Block from '../Block.svelte';
	import Specimen from '../Specimen.svelte';
	import TokenName from '../TokenName.svelte';
	import type { Token } from '../tokens.server.ts';
	import type { PageData } from '../$types';

	let { data }: { data: PageData } = $props();

	const sample = 'Intelligence for Every Mission';
	const sampleKorean = '모든 임무를 위한 인텔리전스';

	/** Shows a token on sample text, by what kind of token it is. */
	function sampleStyle({ name }: Token) {
		if (name.startsWith('--font')) return `font-family: var(${name}); font-size: 30px`;
		if (name.startsWith('--text')) return `font-size: var(${name}); font-weight: 680`;
		if (name.startsWith('--weight')) return `font-weight: var(${name}); font-size: 34px`;
		if (name.startsWith('--tracking')) return `letter-spacing: var(${name}); font-size: 34px`;
		return '';
	}
</script>

{#each data.tokens.typography as group (group.title)}
	<Block title={group.title} note={group.note}>
		<div class="ds-rows">
			{#each group.tokens as token (token.name)}
				<div class="ds-row">
					<TokenName {token} />
					<p class="ds-type-sample" style={sampleStyle(token)}>
						{sample}
						{#if !token.name.startsWith('--text-display')}· {sampleKorean}{/if}
					</p>
				</div>
			{/each}
		</div>
	</Block>
{/each}

<Block
	title="Text styles"
	note="Headings take their size from the type scale; base.css styles the elements, text.css the classes."
>
	<!-- The samples look like headings but are not, so the slide's outline stays its own. -->
	<div class="ds-specimens">
		<Specimen name="<h1>" note="--text-display, heavy" wide>
			<h1 role="presentation">Intelligence for <em>Every</em> Mission</h1>
		</Specimen>
		<Specimen name="<h2>" note="--text-heading, bold">
			<h2 role="presentation">Latest news</h2>
		</Specimen>
		<Specimen name="<h3>" note="--text-title, bold">
			<h3 role="presentation">On-premise AX</h3>
		</Specimen>
		<Specimen name="<em> in a heading" note="An accent color, not italics">
			<h3 role="presentation">Every <em>mission</em></h3>
		</Specimen>
		<Specimen name=".lede" note="Intro paragraph under a display heading">
			<p class="lede">From mission planning to autonomous execution.</p>
		</Specimen>
		<Specimen name=".body-text" note="Paragraph inside a section">
			<p class="body-text">
				Advisor Lauren builds on-premise AI that reads drone video and sensor data. 어드바이저로렌은
				드론 영상과 센서 데이터를 읽는 AI를 만듭니다.
			</p>
		</Specimen>
		<Specimen name="<p>" note="Body text, --text-md">
			<p>
				Korean wraps between words, not syllables: 한국어는 음절이 아니라 단어 사이에서 줄을
				바꿉니다.
			</p>
		</Specimen>
		<Specimen name="<Eyebrow>" note="Small uppercase label">
			<div class="ds-stack">
				<Eyebrow>01 / Product</Eyebrow>
				<Eyebrow marker>Newsroom</Eyebrow>
			</div>
		</Specimen>
		<Specimen name=".caption" note="Small side note">
			<span class="caption">Photo: Advisor Lauren, 2026</span>
		</Specimen>
		<Specimen name="<code>" note="--font-mono">
			<code>npm run build</code>
		</Specimen>
	</div>
</Block>
