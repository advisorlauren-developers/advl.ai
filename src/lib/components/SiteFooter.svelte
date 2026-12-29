<script lang="ts">
	type FooterLink = {
		/** Without one the label shows as plain text, such as a social account with no address yet. */
		href?: string;
		label: string;
		/** Leaves this site, such as a social profile. Opens in a new window, with the hidden note. */
		external?: boolean;
	};

	type FooterGroup = {
		title: string;
		links: FooterLink[];
	};

	type Props = {
		id?: string;
		/** Columns of links, such as company pages or ways to get in touch. */
		groups: FooterGroup[];
		/** Accessible name of the link columns, such as "Footer navigation". */
		navLabel: string;
		/** Hidden text after links that leave the site, such as " (external site, opens in a new window)". */
		externalNote?: string;
		/** First line of the company block, such as "© 2026 Company". */
		copyright: string;
		/** Lines of company details under the copyright, such as the business registration number. */
		details?: string[];
		/** Small links at the end of the company block, such as the privacy policy. */
		legalLinks?: FooterLink[];
	};

	let {
		id,
		groups,
		navLabel,
		externalNote = '',
		copyright,
		details = [],
		legalLinks = []
	}: Props = $props();
</script>

<!--
	The link columns come first, so they are read before the company details. On wide screens the
	details move into the space at the start of the row (see site-footer.css). Each link column
	takes a column of the grid, so the grid needs the column count. The footer takes the dark
	theme's colors, whatever theme the page uses.
-->
<footer
	class="site-footer"
	{id}
	data-theme="dark"
	style:--footer-columns={Math.max(groups.length, 1)}
>
	<!-- The caller owns the hrefs, so this component cannot call resolve() itself. -->
	<!-- eslint-disable svelte/no-navigation-without-resolve -->
	<nav class="site-footer-nav" aria-label={navLabel}>
		{#each groups as group (group.title)}
			<div>
				<h2 class="site-footer-heading">{group.title}</h2>
				<ul class="site-footer-links">
					{#each group.links as link (link.label)}
						<li>
							{#if link.href}
								<a
									href={link.href}
									target={link.external ? '_blank' : undefined}
									rel={link.external ? 'noopener' : undefined}
								>
									{link.label}{#if link.external}<span class="visually-hidden">
											{externalNote}
										</span>{/if}
								</a>
							{:else}
								<span>{link.label}</span>
							{/if}
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</nav>

	<div class="site-footer-legal">
		<p class="site-footer-copyright">{copyright}</p>
		{#if details.length > 0}
			<div class="site-footer-details">
				{#each details as detail (detail)}<p>{detail}</p>{/each}
			</div>
		{/if}
		{#if legalLinks.length > 0}
			<ul>
				{#each legalLinks as link (link.href)}
					<li><a href={link.href}>{link.label}</a></li>
				{/each}
			</ul>
		{/if}
	</div>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
</footer>
