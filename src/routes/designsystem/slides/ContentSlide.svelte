<script lang="ts">
	import Button from '#lib/components/Button.svelte';
	import Disclosure from '#lib/components/Disclosure.svelte';
	import Media from '#lib/components/Media.svelte';
	import NumberedItem from '#lib/components/NumberedItem.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import PageNav from '#lib/components/PageNav.svelte';
	import Section from '#lib/components/Section.svelte';
	import Typewriter from '#lib/components/Typewriter.svelte';
	import Block from '../Block.svelte';
	import Specimen from '../Specimen.svelte';

	// A product page's place in the site, as `getPageNav` returns it.
	const pageNav = {
		trail: [
			{ label: 'Home', path: '' },
			{ label: 'Physical AI', path: 'physical-ai' },
			{ label: 'LAUREN Edge' }
		],
		tabs: [
			{ path: 'physical-ai', label: 'Physical AI', current: false },
			{ path: 'physical-ai/edge', label: 'LAUREN Edge', current: true },
			{ path: 'physical-ai/studio', label: 'LAUREN Studio', current: false }
		]
	};

	// Typing plays once as it appears, so a new key types it again.
	let typing = $state(0);
</script>

<Block
	title="Headers"
	note="<PageNav> shows the way back up the site and tabs for the pages beside this one. <PageHeader> opens an inner page with a title that ends in an accent dot; it may carry a label, a tagline and buttons, with a picture across the page's width under the text. <Section> wraps each block of a page under a rule, with a small label over its title; its split layout moves the content into the wide column on the right, where a picture fills the column."
>
	<div class="ds-specimens">
		<Specimen name="<PageNav nav>" note="Under the site header of an inner page" wide>
			<PageNav nav={pageNav} />
		</Specimen>
		<Specimen name="<PageHeader>" wide>
			<PageHeader
				title="Newsroom"
				description="News and press coverage of Advisor Lauren’s drone and AI work."
			/>
		</Specimen>
		<Specimen
			name="<Section label tone=&quot;subtle&quot;>"
			note="Plain, on a tinted surface, or dark"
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
	title="Media and steps"
	note="<Media> crops a picture to a wide frame that fills its column; without one a glint of light crosses the empty frame from left to right, over and over. .steps puts the stages of a process side by side under numbered rules."
>
	<div class="ds-specimens">
		<Specimen name="<Media>" note="Without a picture yet, with or without a caption">
			<Media caption="Blade cutaway" />
		</Specimen>
		<Specimen name=".steps" wide>
			<ol class="steps">
				<li>
					<h3>Field data</h3>
					<p>Align sensor data with the event reported by the operator.</p>
				</li>
				<li>
					<h3>Simulation</h3>
					<p>Recreate the conditions and compare software versions.</p>
				</li>
				<li>
					<h3>Field retest</h3>
					<p>Return the tested version to the aircraft and repeat the checks.</p>
				</li>
			</ol>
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
