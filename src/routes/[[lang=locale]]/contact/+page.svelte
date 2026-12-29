<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import Icon from '#lib/components/Icon.svelte';
	import Inquiry from '#lib/components/Inquiry.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import PageMeta from '#lib/components/PageMeta.svelte';
	import PageNav from '#lib/components/PageNav.svelte';
	import Section from '#lib/components/Section.svelte';
	import { t } from '#lib/i18n/index.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	/** Subject of the inquiry. A page's contact button names one in the address: `?topic=edge`. */
	let topic = $state<string>();

	// The pages are built ahead of time without the query, so it is read in the browser.
	afterNavigate(({ to }) => {
		topic = to?.url.searchParams.get('topic') ?? undefined;
	});
</script>

<PageMeta title={t('contact.label')} description={t('contact.description')} />

<PageNav nav={data.nav} />

<PageHeader
	label={t('contact.label')}
	title={t('contact.title')}
	description={t('contact.description')}
/>

<Section title={t('contact.inquiry')} layout="split">
	<Inquiry email={data.company.email} topics={data.contactTopics} bind:topic />
</Section>

<Section label={t('contact.offices.label')} title={t('contact.offices')}>
	<!-- Phone, email, map and social links leave the site, so they are not resolved as routes. -->
	<!-- eslint-disable svelte/no-navigation-without-resolve -->
	<dl class="contact-list">
		<div>
			<dt>{t('contact.phone')}</dt>
			<dd><a href={data.company.phone.href}>{data.company.phone.number}</a></dd>
		</div>
		<div>
			<dt>{t('contact.email')}</dt>
			<dd><a href="mailto:{data.company.email}">{data.company.email}</a></dd>
		</div>
		<div>
			<dt>{t('contact.address')}</dt>
			<dd class="contact-address">
				<p>{data.company.address}</p>
				<!-- Visitors pick the map service they use. -->
				<p class="contact-maps">
					<span>{t('contact.map')}</span>
					{#each data.company.maps as { service, url } (service)}
						<a href={url} target="_blank" rel="noopener">
							{t(`contact.map.${service}`)}<span class="visually-hidden">
								{t('site.externalNewWindow')}
							</span>
						</a>
					{/each}
				</p>
			</dd>
		</div>
		<div>
			<dt>{t('contact.social')}</dt>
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
