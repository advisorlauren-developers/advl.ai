<script lang="ts">
	import { resolve } from '$app/paths';
	import Button from '#lib/components/Button.svelte';
	import Link from '#lib/components/Link.svelte';
	import Media from '#lib/components/Media.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import PageMeta from '#lib/components/PageMeta.svelte';
	import PageNav from '#lib/components/PageNav.svelte';
	import Section from '#lib/components/Section.svelte';
	import { t } from '#lib/i18n/index.ts';
	import { localePrefix } from '#lib/i18n/locales.ts';
	import type { PageProps } from './$types';

	// A product, a module, a use case or a company page. Edit the text in
	// `content/pages/<locale>.json`; every page there has the same blocks.
	let { data }: PageProps = $props();
	let detail = $derived(data.detail);

	let home = $derived(resolve(localePrefix(data.locale)));
	/** Address of the page at `path` in this locale. */
	const to = (path: string) => `${home}${path}/`;
	// The contact page reads the subject to preselect from the address.
	let contactHref = $derived(`${home}contact/?topic=${detail.contact?.topic}`);
</script>

<PageMeta title={detail.name} description={detail.lead} />

<PageNav nav={data.nav} />

{#snippet picture()}
	<Media image={detail.image} />
{/snippet}

{#snippet contactButton()}
	<Button href={contactHref} variant="accent">{detail.contact?.label}</Button>
{/snippet}

<PageHeader
	label={detail.label}
	title={detail.title}
	tagline={detail.tagline}
	description={detail.lead}
	media={picture}
	actions={detail.contact ? contactButton : undefined}
/>

<Section label={detail.flow.label} title={detail.flow.title}>
	<ol class="steps">
		{#each detail.flow.steps as step (step.title)}
			<li>
				<h3>
					{#if step.page}
						<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -- `to` starts from a resolved address -->
						<a href={to(step.page)}>{step.title}</a>
					{:else}
						{step.title}
					{/if}
				</h3>
				<p>{step.text}</p>
			</li>
		{/each}
	</ol>
</Section>

<!-- A closer look. Its picture is still to come, so the frame holds the place. -->
{#if detail.detail}
	<Section label={detail.detail.label} title={detail.detail.title} layout="split">
		<p class="body-text">{detail.detail.text}</p>
		{#if detail.contact}
			<div class="section-links">
				<Link href={contactHref}>{detail.contact.label}</Link>
			</div>
		{/if}
		<Media />
	</Section>
{/if}

<nav class="section related" aria-label={t('page.related')}>
	<span class="eyebrow">{t('page.related')}</span>
	<div class="section-links">
		{#each data.related as link (link.path)}
			<Link href={to(link.path)}>{link.label}</Link>
		{/each}
	</div>
</nav>
