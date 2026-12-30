<script lang="ts">
	import type { Leader, ProfileSite } from '#lib/content/leaders.server.ts';
	import { t } from '#lib/i18n/index.ts';
	import Icon from './Icon.svelte';
	import type { IconName } from './icons.ts';

	/** The leaders, from `listLeaders`. */
	let { leaders }: { leaders: Leader[] } = $props();

	const profileIcons: Record<ProfileSite, IconName> = {
		linkedin: 'linkedin',
		scholar: 'google-scholar'
	};
</script>

<!-- The leaders with their own portraits, under a heading the caller writes. -->
<ul class="people">
	{#each leaders as leader (leader.slug)}
		<!-- A profile may be in a fallback language, so mark the language it is written in. -->
		<li lang={leader.locale}>
			<!-- The name follows right below, so the portrait needs no text of its own. -->
			<img class="person-photo" src={leader.photo} alt="" width="1200" height="1500" />
			<div class="person-info">
				<div>
					<h4 class="person-name">{leader.name}</h4>
					<p class="person-role">{leader.role}</p>
					<!-- Shown over the portrait on hover where a pointer can hover, and here otherwise. -->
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
							{@const label =
								t(`team.profile.${site}`, { name: leader.name }) + t('site.externalNewWindow')}
							<!-- The icon has no words, so the title shows the link's name on hover too. -->
							<a
								class="person-link"
								{href}
								target="_blank"
								rel="noopener"
								aria-label={label}
								title={label}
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
