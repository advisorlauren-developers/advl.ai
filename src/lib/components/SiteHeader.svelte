<script lang="ts">
	import { afterNavigate, goto } from '$app/navigation';
	import { tick, type Snippet } from 'svelte';
	import { on } from 'svelte/events';
	import Icon from './Icon.svelte';
	import Logo from './Logo.svelte';

	type NavLink = {
		href: string;
		label: string;
		/** The visitor is on this page or one of its subpages. */
		current?: boolean;
		/**
		 * For a link to a section of this page: where a click goes instead once the visitor is
		 * already at that section, so a second click moves on to the full page.
		 */
		nextHref?: string;
	};

	type Props = {
		/** Where the logo links to. */
		homeHref?: string;
		links: NavLink[];
		/** Accessible name of the navigation, such as "Main navigation". */
		navLabel: string;
		/** Accessible name of the mobile menu button, such as "Menu". */
		menuLabel: string;
		/** Controls next to the navigation, such as a language picker or a button. */
		tools?: Snippet;
	};

	let { homeHref = '/', links, navLabel, menuLabel, tools }: Props = $props();

	const navId = $props.id();

	// Only the top bar layout uses this; the side rail always shows the links.
	let open = $state(false);
	let nav: HTMLElement;
	let toggle: HTMLButtonElement;

	function show() {
		open = true;
		// The panel is still hidden until the DOM updates, so move focus after that.
		void tick().then(() => nav.querySelector('a')?.focus({ preventScroll: true }));
	}

	function hide(returnFocus = false) {
		open = false;
		if (returnFocus) toggle.focus({ preventScroll: true });
	}

	function closeWhenOutside(event: Event) {
		const target = event.target as Node;
		if (open && !nav.contains(target) && !toggle.contains(target)) hide();
	}

	function closeOnEscape(event: KeyboardEvent) {
		if (open && event.key === 'Escape') hide(true);
	}

	function follow(event: MouseEvent, link: NavLink) {
		hide();
		// Let modified clicks open the link as written, such as in a new tab.
		if (!link.nextHref || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey)
			return;

		// The visitor is at the section when it is the one in view, or when the last click led there.
		// The second check covers the top bar, which scrolls away with the page.
		if (sectionHref === link.href || location.hash === new URL(link.href, location.href).hash) {
			event.preventDefault();
			// eslint-disable-next-line svelte/no-navigation-without-resolve -- the caller resolves it
			void goto(link.nextHref);
		}
	}

	// Reset the menu when the layout switches to the side rail (see site-header.css).
	function closeOnWideScreen() {
		return on(matchMedia('(min-width: 941px)'), 'change', () => hide());
	}

	/** The link to the section of this page in view, marked like the current page. */
	let sectionHref = $state('');
	let frame = 0;

	// The section in view is the last one whose top has passed a line a quarter of the way down
	// the window. Comparing tops, not link order, handles nested sections and any page order.
	function findSectionInView() {
		frame = 0;
		const line = innerHeight / 4;
		let found = '';
		let foundTop = -Infinity;
		for (const link of links) {
			const { hash, pathname } = new URL(link.href, location.href);
			if (!hash || pathname !== location.pathname) continue;
			const top = document.getElementById(hash.slice(1))?.getBoundingClientRect().top;
			if (top !== undefined && top <= line && top > foundTop) {
				found = link.href;
				foundTop = top;
			}
		}
		sectionHref = found;
	}

	// Scroll events come faster than frames, so check once per frame.
	function scheduleCheck() {
		frame ||= requestAnimationFrame(findSectionInView);
	}

	afterNavigate(findSectionInView);
</script>

<svelte:window onscroll={scheduleCheck} onresize={scheduleCheck} />

<svelte:document
	onpointerdown={closeWhenOutside}
	onfocusin={closeWhenOutside}
	onkeydown={closeOnEscape}
/>

<header class="site-header" {@attach closeOnWideScreen}>
	<!-- The caller owns the hrefs, so this component cannot call resolve() itself. -->
	<!-- eslint-disable svelte/no-navigation-without-resolve -->
	<a class="site-brand" href={homeHref}><Logo /></a>
	<nav class={['site-nav', open && 'open']} id={navId} aria-label={navLabel} bind:this={nav}>
		{#each links as link (link.href)}
			<a
				href={link.href}
				aria-current={link.current ? 'page' : link.href === sectionHref ? 'location' : undefined}
				onclick={(event) => follow(event, link)}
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
			onclick={() => (open ? hide() : show())}
			bind:this={toggle}
		>
			<Icon name={open ? 'close' : 'menu'} size={23} />
		</button>
	</div>
</header>
