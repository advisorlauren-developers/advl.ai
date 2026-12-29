<script lang="ts">
	import { afterNavigate } from '$app/navigation';
	import type { Snippet } from 'svelte';
	import { on } from 'svelte/events';
	import Icon from './Icon.svelte';
	import Logo from './Logo.svelte';

	type NavLink = {
		href: string;
		label: string;
		/** A few words beside the label, such as a product's tagline. */
		note?: string;
		/** The visitor is on this page. */
		current?: boolean;
	};

	type NavGroup = {
		id: string;
		label: string;
		/** A product the whole menu is about, introduced beside its links. */
		intro?: { title: string; text: string };
		links: NavLink[];
		/** The visitor is on one of the menu's pages. */
		current?: boolean;
	};

	type Props = {
		/** Where the logo links to. */
		homeHref?: string;
		/** Menus that open a sheet of links under the bar. */
		groups: NavGroup[];
		/** Plain links after the menus, such as the contact page. */
		links?: NavLink[];
		/** Accessible name of the navigation, such as "Main navigation". */
		navLabel: string;
		/** Accessible name of the mobile menu button, such as "Menu". */
		menuLabel: string;
		/** Controls next to the navigation, such as a language picker or a button. */
		tools?: Snippet;
	};

	let { homeHref = '/', groups, links = [], navLabel, menuLabel, tools }: Props = $props();

	const navId = $props.id();

	// Only the narrow layout uses this; on wide screens the menus are always in the bar.
	let open = $state(false);
	/** The menu whose links show. One at a time. */
	let openGroup = $state<string>();
	let nav: HTMLElement;
	let toggle: HTMLButtonElement;

	function showMenu() {
		open = true;
		// Start at the menu the visitor is in.
		openGroup = groups.find((group) => group.current)?.id;
	}

	function hide() {
		open = false;
		openGroup = undefined;
	}

	function closeWhenOutside(event: Event) {
		const target = event.target as Node;
		if ((open || openGroup) && !nav.contains(target) && !toggle.contains(target)) hide();
	}

	// Focus goes back to the button that opened what closes.
	function closeOnEscape(event: KeyboardEvent) {
		if (event.key !== 'Escape' || !(open || openGroup)) return;
		const opener = open
			? toggle
			: nav.querySelector<HTMLElement>(`[aria-controls="${navId}-${openGroup}"]`);
		hide();
		opener?.focus({ preventScroll: true });
	}

	// Reset the menus when they move between the bar and the sheet (see site-header.css).
	function closeOnWideScreen() {
		return on(matchMedia('(min-width: 941px)'), 'change', hide);
	}

	/** The page has left its top, so content now passes under the bar and its glass shows. */
	let scrolled = $state(false);
	let frame = 0;

	function readScroll() {
		frame = 0;
		scrolled = scrollY > 8;
	}

	// Scroll events come faster than frames, so check once per frame.
	function scheduleCheck() {
		frame ||= requestAnimationFrame(readScroll);
	}

	afterNavigate(() => {
		hide();
		readScroll();
	});
</script>

<svelte:window onscroll={scheduleCheck} />

<svelte:document
	onpointerdown={closeWhenOutside}
	onfocusin={closeWhenOutside}
	onkeydown={closeOnEscape}
/>

<header class={['site-header', scrolled && 'scrolled']} {@attach closeOnWideScreen}>
	<!-- The caller owns the hrefs, so this component cannot call resolve() itself. -->
	<!-- eslint-disable svelte/no-navigation-without-resolve -->
	<a class="site-brand" href={homeHref}><Logo /></a>
	<nav class={['site-nav', open && 'open']} id={navId} aria-label={navLabel} bind:this={nav}>
		{#each groups as group (group.id)}
			{@const expanded = openGroup === group.id}
			<div class="site-nav-group">
				<button
					class="site-nav-trigger"
					type="button"
					aria-expanded={expanded}
					aria-controls="{navId}-{group.id}"
					aria-current={group.current ? 'true' : undefined}
					onclick={() => (openGroup = expanded ? undefined : group.id)}
				>
					{group.label}
					<Icon name="chevron-down" size={15} />
				</button>
				<div class="site-nav-panel" id="{navId}-{group.id}" hidden={!expanded}>
					<div class="site-nav-intro">
						<p class="site-nav-heading">{group.label}</p>
						{#if group.intro}
							<p class="site-nav-about"><b>{group.intro.title}</b> {group.intro.text}</p>
						{/if}
					</div>
					<ul>
						{#each group.links as link (link.href)}
							<li>
								<!-- A click on the open page goes nowhere, so it closes the sheet itself. -->
								<a href={link.href} aria-current={link.current ? 'page' : undefined} onclick={hide}>
									<span>{link.label}</span>
									{#if link.note}<small>{link.note}</small>{/if}
								</a>
							</li>
						{/each}
					</ul>
				</div>
			</div>
		{/each}
		{#each links as link (link.href)}
			<a
				class="site-nav-link"
				href={link.href}
				aria-current={link.current ? 'page' : undefined}
				onclick={hide}
			>
				{link.label}
			</a>
		{/each}
	</nav>
	<!-- eslint-enable svelte/no-navigation-without-resolve -->
	<div class="site-tools">
		{@render tools?.()}
		<button
			class="site-menu-toggle"
			type="button"
			aria-expanded={open}
			aria-controls={navId}
			aria-label={menuLabel}
			onclick={() => (open ? hide() : showMenu())}
			bind:this={toggle}
		>
			<Icon name={open ? 'close' : 'menu'} size={23} />
		</button>
	</div>
</header>
