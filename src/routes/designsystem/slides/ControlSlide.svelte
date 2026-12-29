<script lang="ts">
	import { resolve } from '$app/paths';
	import Button from '#lib/components/Button.svelte';
	import Disclosure from '#lib/components/Disclosure.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import type { IconName } from '#lib/components/icons.ts';
	import LanguagePicker from '#lib/components/LanguagePicker.svelte';
	import Link from '#lib/components/Link.svelte';
	import { languages } from '#lib/i18n/index.ts';
	import { defaultLocale, localePrefix } from '#lib/i18n/locales.ts';
	import Block from '../Block.svelte';
	import Specimen from '../Specimen.svelte';

	const newsroom = resolve(`${localePrefix(defaultLocale)}newsroom/`);
	const physicalAi = resolve(`${localePrefix(defaultLocale)}physical-ai/`);

	let language = $state('ko');

	// The same markup as ThemeToggle. The real one would switch and save the site's theme.
	let dark = $state(false);

	// The same markup as FeedViewPicker. The real one would save the pick as the newsroom's view.
	const views: { value: string; label: string; icon: IconName }[] = [
		{ value: 'grid', label: 'Grid', icon: 'view-grid' },
		{ value: 'list', label: 'List', icon: 'view-rows' },
		{ value: 'simple', label: 'Simple list', icon: 'view-list' }
	];
	let view = $state('grid');
</script>

<Block
	title="Button"
	note="<Button> is a link with href and a button without. The filled button leads, the accent one marks the key action of a block, and the outline one sits over photos and video."
>
	<div class="ds-specimens">
		<Specimen name="<Button>" note="--bg-inverse fill">
			<Button>Contact us</Button>
			<Button icon="arrow-right">With icon</Button>
		</Specimen>
		<Specimen name="<Button variant=&quot;accent&quot;>" note="The key action of a block">
			<Button variant="accent">Explore LAUREN Edge</Button>
		</Specimen>
		<Specimen name="<Button size=&quot;lg&quot;>" note="One large action that ends a block">
			<Button size="lg" icon="arrow-right">View all projects</Button>
		</Specimen>
		<Specimen
			name="<Button variant=&quot;secondary&quot;>"
			note="Over a photo or video"
			tone="photo"
		>
			<Button variant="secondary">Mission</Button>
			<Button variant="secondary">Milestones</Button>
		</Specimen>
		<Specimen name="<Button disabled>" note="Faded and not pressable">
			<Button disabled>Unavailable</Button>
		</Specimen>
		<Specimen name="<Button block>" note="Fills its container">
			<Button block icon="arrow-right">Send</Button>
		</Specimen>
	</div>
</Block>

<Block
	title="Select"
	note=".select with a .field-label over it. The browser draws the arrow and the list, in the theme's color scheme."
>
	<div class="ds-specimens">
		<Specimen name=".select" note="The subject of an inquiry">
			<div>
				<label class="field-label" for="ds-select">Topic</label>
				<select class="select" id="ds-select">
					<option>General</option>
					<option>LAUREN Edge</option>
					<option>LAUREN AI Ops</option>
				</select>
			</div>
		</Specimen>
	</div>
</Block>

<Block
	title="Link"
	note="<Link> for links that stand alone, as underlined text; the underline variant, with an arrow, ends a section and leads to a full list. Plain links in running text use the text variant."
>
	<div class="ds-specimens">
		<Specimen name="<Link>" note="Standalone: underlined text">
			<Link href={physicalAi}>Physical AI</Link>
		</Specimen>
		<Specimen name="<Link variant=&quot;underline&quot;>" note="At the end of a section">
			<Link href={newsroom} variant="underline" icon="arrow-right">See all news</Link>
		</Specimen>
		<Specimen
			name="<Link variant=&quot;display&quot;>"
			note="One large action, such as an email"
			wide
		>
			<Link href="mailto:contact@advl.ai" variant="display" icon="arrow-right">
				contact@advl.ai
			</Link>
		</Specimen>
		<Specimen name="<Link variant=&quot;text&quot;>" note="Inside a sentence">
			<p>
				Read the latest stories in the <Link href={newsroom} variant="text">newsroom</Link>.
			</p>
		</Specimen>
	</div>
</Block>

<Block
	title="Menus and switches"
	note="A dropdown for one choice from a list, a button that switches on and off, and a row of icon buttons for a few views."
>
	<div class="ds-specimens">
		<Specimen name="<LanguagePicker>" note="Arrow keys move through the list; Escape closes it">
			<LanguagePicker {languages} bind:value={language} label="Select language" />
		</Specimen>
		<Specimen
			name="<ThemeToggle>"
			note="Beside the language picker; pressed while the page is dark. Pressing here changes nothing else"
		>
			<button
				class="theme-toggle"
				type="button"
				aria-label="Dark mode"
				title="Dark mode"
				aria-pressed={dark}
				onclick={() => (dark = !dark)}
			>
				<Icon name={dark ? 'moon' : 'sun'} size={20} />
			</button>
		</Specimen>
		<Specimen name="<FeedViewPicker>" note="Shown with the same markup; picking here saves nothing">
			<div class="view-switch" role="group" aria-label="View">
				{#each views as option (option.value)}
					<button
						type="button"
						aria-label={option.label}
						title={option.label}
						aria-pressed={view === option.value}
						onclick={() => (view = option.value)}
					>
						<Icon name={option.icon} size={18} />
					</button>
				{/each}
			</div>
		</Specimen>
	</div>
</Block>

<Block
	title="Disclosure"
	note="<Disclosure> opens and closes a block; stack several for an accordion."
>
	<div class="ds-specimens">
		<Specimen name="<Disclosure>" wide>
			<div class="ds-stack">
				<Disclosure summary="Where does the data stay?">
					<p class="body-text">On servers inside the customer's own network.</p>
				</Disclosure>
				<Disclosure summary="Which drones does it support?" open>
					<p class="body-text">Any drone that records video the inspector can read.</p>
				</Disclosure>
			</div>
		</Specimen>
		<Specimen name="<Disclosure compact>" note="For secondary notes" wide>
			<Disclosure compact summary="Key features">
				<p class="body-text">Defect detection, reports and a review screen.</p>
			</Disclosure>
		</Specimen>
	</div>
</Block>
