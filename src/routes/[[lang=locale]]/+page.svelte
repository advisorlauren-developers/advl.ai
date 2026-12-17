<script lang="ts">
	import { resolve } from '$app/paths';
	import heroPoster from '#lib/assets/home/hero-poster.webp';
	import heroVideo from '#lib/assets/home/hero.mp4';
	import Button from '#lib/components/Button.svelte';
	import Hero from '#lib/components/Hero.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import Link from '#lib/components/Link.svelte';
	import Logo from '#lib/components/Logo.svelte';
	import LogoMarquee from '#lib/components/LogoMarquee.svelte';
	import NewsCard from '#lib/components/NewsCard.svelte';
	import PageMeta from '#lib/components/PageMeta.svelte';
	import PaperRow from '#lib/components/PaperRow.svelte';
	import Section from '#lib/components/Section.svelte';
	import Tile from '#lib/components/Tile.svelte';
	import TileGroup from '#lib/components/TileGroup.svelte';
	import Typewriter from '#lib/components/Typewriter.svelte';
	import { t } from '#lib/i18n/index.ts';
	import { localePrefix } from '#lib/i18n/locales.ts';
	import { translate } from '#lib/i18n/translate.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	// The hero's title and subtitle are English whatever the page's language.
	const heroTitle = translate('en', 'home.hero.title');
	const heroSubtitle = translate('en', 'home.hero.subtitle');

	let productsPage = $derived(resolve(`${localePrefix(data.locale)}products/`));
	let newsroom = $derived(resolve(`${localePrefix(data.locale)}newsroom/`));
	let publicationsPage = $derived(resolve(`${localePrefix(data.locale)}publications/`));
	let missionPage = $derived(resolve(`${localePrefix(data.locale)}mission/`));
	let milestonesPage = $derived(resolve(`${localePrefix(data.locale)}milestones/`));
	let teamPage = $derived(resolve(`${localePrefix(data.locale)}team/`));
</script>

<PageMeta title={t('home.metaTitle')} description={t('home.metaDescription')} />

<Hero id="focus" lang="en" lede={heroSubtitle} video={{ src: heroVideo, poster: heroPoster }}>
	{#snippet title()}
		<Typewriter lines={[heroTitle]} />
	{/snippet}
	{#snippet logo()}
		<Logo />
	{/snippet}
	{#snippet actions()}
		<Button href={missionPage} variant="secondary">{t('nav.mission')}</Button>
		<Button href={milestonesPage} variant="secondary">{t('nav.milestones')}</Button>
		<Button href={teamPage} variant="secondary">{t('nav.team')}</Button>
	{/snippet}
</Hero>

<!-- The products as photo tiles under the hero; the products page has the details. -->
<section class="product-tiles" id="products" aria-labelledby="products-title">
	<h2 class="visually-hidden" id="products-title">{t('home.products.title')}</h2>
	<TileGroup label={t('home.products.title')}>
		{#each data.tiles as tile, index (tile.id)}
			<Tile
				href="{productsPage}#{tile.id}"
				label="{String(index + 1).padStart(2, '0')} / {tile.tag}"
				title={tile.title}
				subtitle={tile.subtitle}
				image={{ src: tile.image, alt: '', position: tile.imagePosition }}
			/>
		{/each}
	</TileGroup>
	<Button href={productsPage} size="lg" icon="arrow-right">{t('home.products.link')}</Button>
</section>

<!-- Sections follow the side rail's order; the partner logos have no link of their own. -->
<Section id="partners" title={t('home.partners.title')} hideTitle>
	<LogoMarquee rows={data.logoRows} />
</Section>

<Section id="news" label="Newsroom" title={t('home.news.title')}>
	<ul class="news-grid latest">
		{#each data.news as item (item.slug)}
			<li><NewsCard {item} /></li>
		{/each}
	</ul>
	<Link href={newsroom} variant="underline" icon="arrow-right">{t('home.news.link')}</Link>
</Section>

<!-- The newest papers as a simple list, as the publications page shows them by default. -->
<Section id="publications" label="Publications" title={t('home.publications.title')}>
	<ul class="paper-list">
		{#each data.papers as paper (paper.slug)}
			<PaperRow {paper} />
		{/each}
	</ul>
	<Link href={publicationsPage} variant="underline" icon="arrow-right">
		{t('home.publications.link')}
	</Link>
</Section>

<Section class="contact" id="contact" label="Contact" title={t('home.contact.title')} tone="subtle">
	<!-- Phone, email, map and social links leave the site, so they are not resolved as routes. -->
	<!-- eslint-disable svelte/no-navigation-without-resolve -->
	<dl class="contact-list">
		<div>
			<dt>{t('home.contact.phone')}</dt>
			<dd><a href={data.company.phone.href}>{data.company.phone.number}</a></dd>
		</div>
		<div>
			<dt>{t('home.contact.email')}</dt>
			<dd><a href="mailto:{data.company.email}">{data.company.email}</a></dd>
		</div>
		<div>
			<dt>{t('home.contact.address')}</dt>
			<dd class="contact-address">
				<p>{data.company.address}</p>
				<!-- Visitors pick the map service they use. -->
				<p class="contact-maps">
					<span>{t('home.contact.map')}</span>
					{#each data.company.maps as { service, url } (service)}
						<a href={url} target="_blank" rel="noopener">
							{t(`home.contact.map.${service}`)}<span class="visually-hidden">
								{t('site.externalNewWindow')}
							</span>
						</a>
					{/each}
				</p>
			</dd>
		</div>
		<div>
			<dt>{t('home.contact.social')}</dt>
			<dd class="contact-social">
				{#each data.social as account (account.name)}
					{#if account.url}
						<a
							href={account.url}
							target="_blank"
							rel="noopener"
							aria-label="{account.name}{t('site.externalNewWindow')}"
						>
							<Icon name={account.icon} />
						</a>
					{:else}
						<!-- No address yet: the logo shows but does not link. -->
						<span role="img" aria-label={account.name}><Icon name={account.icon} /></span>
					{/if}
				{/each}
			</dd>
		</div>
	</dl>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
</Section>
