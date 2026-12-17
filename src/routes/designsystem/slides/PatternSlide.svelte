<script lang="ts">
	import { resolve } from '$app/paths';
	import Icon from '#lib/components/Icon.svelte';
	import type { IconName } from '#lib/components/icons.ts';
	import SiteFooter from '#lib/components/SiteFooter.svelte';
	import type { ProfileSite } from '#lib/content/leaders.server.ts';
	import { formatDate, t } from '#lib/i18n/index.ts';
	import { defaultLocale, localePrefix } from '#lib/i18n/locales.ts';
	import Block from '../Block.svelte';
	import type { PageData } from '../$types';

	let { data }: { data: PageData } = $props();

	const profileIcons: Record<ProfileSite, IconName> = {
		linkedin: 'linkedin',
		scholar: 'google-scholar'
	};

	let footerGroups = $derived([
		{
			title: t('footer.company'),
			links: [
				{ href: resolve(`${localePrefix(defaultLocale)}products/`), label: t('nav.products') },
				{ href: resolve(`${localePrefix(defaultLocale)}newsroom/`), label: t('nav.newsroom') }
			]
		},
		{
			title: t('footer.contact'),
			links: [
				{ href: `mailto:${data.company.email}`, label: data.company.email },
				...data.social.map(({ name, url }) => ({ href: url, label: name, external: true }))
			]
		}
	]);
</script>

<!-- The same markup the site's pages use, filled with a few real entries. -->
<Block
	title="Timeline"
	note=".timeline on the milestones page: the month on the left, what happened on the right."
>
	<ol class="timeline">
		{#each data.milestones as milestone (milestone.date)}
			<li>
				<time datetime={milestone.date}>{formatDate(milestone.date)}</time>
				<ul>
					{#each milestone.events as event (event)}
						<li>{event}</li>
					{/each}
				</ul>
			</li>
		{/each}
	</ol>
</Block>

<Block
	title="Mission cycle"
	note=".mission-cycle on the mission page: stages joined by drawn arrows, the last one turning back."
>
	<ol class="mission-cycle" style:--phase-count={data.mission.phases.length}>
		{#each data.mission.phases as phase, index (phase)}
			<li>
				<small>{String(index + 1).padStart(2, '0')}</small>
				{phase}
			</li>
		{/each}
	</ol>
</Block>

<Block
	title="People"
	note=".people on the team page: a 4:5 portrait, the name and role, and profile links. A summary and career points show over the portrait on hover."
>
	<ul class="people">
		{#each data.leaders as leader (leader.slug)}
			<li lang={leader.locale}>
				<img class="person-photo" src={leader.photo} alt="" width="1200" height="1500" />
				<div class="person-info">
					<div>
						<p class="person-name">{leader.name}</p>
						<p class="person-role">{leader.role}</p>
						{#if leader.summary || leader.points.length > 0}
							<div class="person-bio">
								{#if leader.summary}<p class="person-summary">{leader.summary}</p>{/if}
								{#if leader.points.length > 0}
									<ul class="person-points">
										{#each leader.points as point (point)}
											<li>{point}</li>
										{/each}
									</ul>
								{/if}
							</div>
						{/if}
					</div>
					{#if leader.profiles.length > 0}
						<!-- Profiles on other sites, so there are no routes to resolve. -->
						<!-- eslint-disable svelte/no-navigation-without-resolve -->
						<div class="person-links">
							{#each leader.profiles as { site, href } (site)}
								<a
									class="person-link"
									{href}
									target="_blank"
									rel="noopener"
									aria-label={site}
									title={site}
								>
									<Icon name={profileIcons[site]} />
								</a>
							{/each}
						</div>
						<!-- eslint-enable svelte/no-navigation-without-resolve -->
					{/if}
				</div>
			</li>
		{/each}
	</ul>
</Block>

<Block
	title="Contact list"
	note=".contact-list in the home contact section: a small label beside a large value in each row."
>
	<!-- Phone, email and social links leave the site, so they are not resolved as routes. -->
	<!-- eslint-disable svelte/no-navigation-without-resolve -->
	<dl class="contact-list">
		<div>
			<dt>Main number</dt>
			<dd><a href={data.company.phone.href}>{data.company.phone.number}</a></dd>
		</div>
		<div>
			<dt>Email</dt>
			<dd><a href="mailto:{data.company.email}">{data.company.email}</a></dd>
		</div>
		<div>
			<dt>Social</dt>
			<dd class="contact-social">
				{#each data.social as account (account.name)}
					{#if account.url}
						<a href={account.url} target="_blank" rel="noopener" aria-label={account.name}>
							<Icon name={account.icon} />
						</a>
					{/if}
				{/each}
			</dd>
		</div>
	</dl>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
</Block>

<Block
	title="Site footer"
	note="<SiteFooter> ends every page: link columns on the right, the copyright and legal links on the left. Korean pages add the business registration number."
>
	<SiteFooter
		groups={footerGroups}
		navLabel="Footer navigation example"
		externalNote={t('site.externalNewWindow')}
		copyright={t('footer.copyright', { year: new Date().getFullYear() })}
		legalLinks={[
			{
				href: resolve(`${localePrefix(defaultLocale)}policies/privacy/`),
				label: t('footer.privacy')
			},
			{ href: resolve(`${localePrefix(defaultLocale)}policies/term/`), label: t('footer.terms') }
		]}
	/>
</Block>
