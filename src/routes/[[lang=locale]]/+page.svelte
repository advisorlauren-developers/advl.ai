<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import heroPoster from '#lib/assets/home/hero-poster.webp';
	import heroVideo from '#lib/assets/home/hero.mp4';
	import groupPhoto from '#lib/assets/team/group-photo.webp';
	import Button from '#lib/components/Button.svelte';
	import DemoDialog from '#lib/components/DemoDialog.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import Inquiry from '#lib/components/Inquiry.svelte';
	import Link from '#lib/components/Link.svelte';
	import Logo from '#lib/components/Logo.svelte';
	import LogoMarquee from '#lib/components/LogoMarquee.svelte';
	import Media from '#lib/components/Media.svelte';
	import PageMeta from '#lib/components/PageMeta.svelte';
	import Section from '#lib/components/Section.svelte';
	import StoryList from '#lib/components/StoryList.svelte';
	import Typewriter from '#lib/components/Typewriter.svelte';
	import { t } from '#lib/i18n/index.ts';
	import { localePrefix } from '#lib/i18n/locales.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	let home = $derived(resolve(localePrefix(data.locale)));
	/** Address of the page at `path` in this locale. */
	const to = (path: string) => `${home}${path}/`;

	// One use case leads its section with a picture; the others follow as short notes.
	let leadCase = $derived(data.cases[0]);
	let otherCases = $derived(data.cases.slice(1));
</script>

<PageMeta />

<!--
	The sections follow the order of a first visit: what we add to an aircraft, then the proof.
	Pictures fill their width: the hero video takes the page's, and a section's picture the wide
	column beside its title. Only the links that end a section and lead to a full list carry an arrow.
-->
<Hero
	label={t('home.hero.label')}
	lede={t('home.hero.lede')}
	video={{ src: heroVideo, poster: heroPoster }}
>
	{#snippet title()}
		<Typewriter lines={[t('home.hero.title')]} />
	{/snippet}
	{#snippet logo()}
		<Logo />
	{/snippet}
	{#snippet actions()}
		<Button href={to('physical-ai/edge')} variant="accent">
			{t('home.hero.primary')}
		</Button>
		<Link href={to(leadCase.path)}>{t('home.hero.secondary')}</Link>
	{/snippet}
</Hero>

<!-- The three products as cards. A card without a picture yet shows a blank frame. -->
<Section id="physical-ai" label={t('home.physical.label')} title={t('home.physical.title')}>
	<ul class="cards">
		{#each data.products as product (product.id)}
			<li>
				<article class="card">
					<Media image={product.image} />
					<h3>{product.name}</h3>
					<p class="card-tagline">{product.tagline}</p>
					<p class="card-text">{t(`home.physical.${product.id}.text`)}</p>
					<Link href={to(product.path)}>
						{t(`home.physical.${product.id}.link`)}
					</Link>
				</article>
			</li>
		{/each}
	</ul>
</Section>

<!-- The demo is a page of its own in `static/demos/`, opened over this one. -->
<Section id="demo" label={t('home.demo.label')} title={t('home.demo.title')} layout="split">
	<p class="body-text">{t('home.demo.text')}</p>
	<div class="section-links">
		<DemoDialog
			src={asset('demos/blade.html')}
			title={t('home.demo.frame')}
			label={t('home.demo.action')}
			bar={t('home.demo.bar')}
			closeLabel={t('home.demo.close')}
		/>
	</div>
	<Media caption={t('home.demo.poster')} />
</Section>

<Section id="use-cases" label={t('cases.label')} title={t('home.cases.title')} layout="split">
	<article class="case">
		<Media image={leadCase.image} />
		<span class="eyebrow">{leadCase.id}</span>
		<h3>{t(`home.cases.${leadCase.id}.title`)}</h3>
		<p>{t(`home.cases.${leadCase.id}.text`)}</p>
		<Link href={to(leadCase.path)}>
			{t(`home.cases.${leadCase.id}.link`)}
		</Link>
	</article>
	<ul class="case-more">
		{#each otherCases as item (item.id)}
			<li>
				<span class="eyebrow">{item.id}</span>
				<h3>{t(`home.cases.${item.id}.title`)}</h3>
				<p>{t(`home.cases.${item.id}.text`)}</p>
				<Link href={to(item.path)}>{t(`home.cases.${item.id}.link`)}</Link>
			</li>
		{/each}
	</ul>
	<Link href={to('use-cases')} variant="underline" icon="arrow-right">
		{t('home.cases.link')}
	</Link>
</Section>

<!-- One platform with its three modules under it. -->
<Section id="secure-ai" label={t('home.secure.label')} title={data.platform.name} layout="split">
	<p class="section-tagline">{data.platform.tagline}</p>
	<p class="body-text">{data.platform.lead}</p>
	<div class="section-links">
		<Link href={to(data.platform.path)}>{t('home.secure.link')}</Link>
	</div>
	<Media image={data.platform.image} />
	<ul class="steps unnumbered">
		{#each data.modules as module (module.id)}
			<li>
				<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- `to` starts from a resolved address -->
				<h3><a href={to(module.path)}>{module.name}</a></h3>
				<p>{t(`home.secure.${module.id}.text`)}</p>
			</li>
		{/each}
	</ul>
</Section>

<Section id="partners" label={t('home.partners.label')} title={t('home.partners.title')}>
	<LogoMarquee rows={data.logoRows} />
</Section>

<Section id="insights" label={t('insights.label')} title={t('insights.title')}>
	<StoryList stories={data.stories} />
	<Link href={to('insights')} variant="underline" icon="arrow-right">
		{t('home.insights.link')}
	</Link>
</Section>

<Section
	id="company"
	label={t('home.company.label')}
	title={t('home.company.title')}
	layout="split"
>
	<p class="body-text">{t('home.company.text')}</p>
	<div class="section-links">
		<Link href={to('vision')}>{t('home.company.vision')}</Link>
		<Link href={to('careers')}>{t('home.company.careers')}</Link>
	</div>
	<Media image={{ src: groupPhoto, alt: t('team.photoAlt'), position: '50% 36%' }} />
</Section>

<!-- The page closes on the start of an inquiry; the footer follows. -->
<Section id="contact" label={t('contact.label')} title={t('contact.title')} layout="split">
	<p class="body-text">{t('home.contact.text')}</p>
	<Inquiry email={data.company.email} topics={data.contactTopics} />
	<Link href={to('contact')} variant="underline" icon="arrow-right">
		{t('home.contact.link')}
	</Link>
</Section>
