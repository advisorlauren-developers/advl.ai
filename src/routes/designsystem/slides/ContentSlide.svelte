<script lang="ts">
	import Button from '#lib/components/Button.svelte';
	import Disclosure from '#lib/components/Disclosure.svelte';
	import NumberedItem from '#lib/components/NumberedItem.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import Section from '#lib/components/Section.svelte';
	import Typewriter from '#lib/components/Typewriter.svelte';
	import Block from '../Block.svelte';
	import Specimen from '../Specimen.svelte';

	// Typing plays once as it appears, so a new key types it again.
	let typing = $state(0);
</script>

<Block
	title="Headers"
	note="<PageHeader> opens an inner page with a title that ends in an accent dot; with an image, a photo fills it behind the text. <Section> wraps each block of a page, with a small label over its title."
>
	<div class="ds-specimens">
		<Specimen name="<PageHeader>" wide>
			<PageHeader
				title="Newsroom"
				description="News and press coverage of Advisor Lauren’s drone and AI work."
			/>
		</Specimen>
		<Specimen
			name="<Section label tone=&quot;subtle&quot;>"
			note="Plain or on a tinted surface"
			wide
		>
			<div class="ds-stack">
				<Section label="Newsroom" title="Latest news" tone="subtle">
					<p class="body-text">
						A section takes the page’s padding and puts its title under a label.
					</p>
				</Section>
			</div>
		</Specimen>
	</div>
</Block>

<Block
	title="Numbered item"
	note="<NumberedItem> lists steps or products: the number and title on the left, details on the right."
>
	<div class="ds-specimens">
		<Specimen name="<NumberedItem>" wide>
			<div class="ds-stack">
				<NumberedItem number="01" title="Planning">
					<p class="body-text">Turns mission orders and the map into routes for each drone.</p>
					<Disclosure compact summary="How it works">
						<p class="body-text">The planner checks terrain, weather and airspace.</p>
					</Disclosure>
				</NumberedItem>
				<NumberedItem number="02" title="Execution">
					<p class="body-text">Drones fly the routes and share what they see.</p>
				</NumberedItem>
			</div>
		</Specimen>
	</div>
</Block>

<Block
	title="Typed heading"
	note="<Typewriter> types its lines once when it appears, behind a cursor that blinks at the end. The home hero sets its start and speed."
>
	<div class="ds-specimens">
		<Specimen name="<Typewriter lines>" wide>
			<div class="ds-stack">
				{#key typing}
					<h2 role="presentation">
						<Typewriter lines={['Intelligence for', 'Every Mission']} accent="." />
					</h2>
				{/key}
				<div><Button onclick={() => typing++}>Type again</Button></div>
			</div>
		</Specimen>
	</div>
</Block>

<Block
	title="Long-form text"
	note=".prose styles text rendered from Markdown, such as the privacy policy and terms."
>
	<div class="ds-specimens">
		<Specimen name=".prose" wide>
			<div class="prose">
				<h2>1. Purpose</h2>
				<p>
					These terms set out how Advisor Lauren provides its services and what users and the
					company agree to. See the <a href="#content">privacy policy</a> for how data is handled.
				</p>
				<ul>
					<li>Services are provided on the customer’s own servers.</li>
					<li>Users keep the rights to their data.</li>
				</ul>
				<blockquote>Questions go to <code>contact@advl.ai</code>.</blockquote>
				<table>
					<thead>
						<tr><th>Item</th><th>Kept for</th></tr>
					</thead>
					<tbody>
						<tr><td>Contact details</td><td>3 years</td></tr>
						<tr><td>Access logs</td><td>3 months</td></tr>
					</tbody>
				</table>
			</div>
		</Specimen>
	</div>
</Block>
