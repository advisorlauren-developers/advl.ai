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

	/** A menu: its name is a link to its page, and its links jump to that page's sections. */
	type NavGroup = NavLink & {
		id: string;
		links: NavLink[];
	};

	type Props = {
		/** Where the logo links to. */
		homeHref?: string;
		/**
		 * The bar's entries, in order. A menu's name goes to its page; the arrow beside it, or the
		 * mouse over the menu, opens a sheet of links under the bar. A plain link has no sheet.
		 */
		items: (NavGroup | NavLink)[];
		/** Accessible name of the navigation, such as "Main navigation". */
		navLabel: string;
		/** Accessible name of the mobile menu button, such as "Menu". It also names each menu's arrow. */
		menuLabel: string;
		/** Controls next to the navigation, such as a language picker or a button. */
		tools?: Snippet;
	};

	let { homeHref = '/', items, navLabel, menuLabel, tools }: Props = $props();

	/** A menu has links of its own; any other entry is one link. */
	const isMenu = (item: NavGroup | NavLink): item is NavGroup => 'links' in item;

	const navId = $props.id();

	// Only the narrow layout uses this; on wide screens the menus are always in the bar.
	let open = $state(false);
	/** The menu whose links show. One at a time. */
	let openGroup = $state<string>();
	/** The open menu was asked for with a click, a tap or the keyboard, so it stays when the mouse leaves. */
	let pinned = false;
	let hoverTimer: ReturnType<typeof setTimeout> | undefined;
	let nav: HTMLElement;
	let toggle: HTMLButtonElement;

	function showMenu() {
		open = true;
		// Start at the menu the visitor is in.
		openGroup = items.filter(isMenu).find((menu) => menu.current)?.id;
		pinned = true;
	}

	function hide() {
		clearTimeout(hoverTimer);
		open = false;
		openGroup = undefined;
		pinned = false;
	}

	// A click on a menu that the mouse only hovered open keeps it open; the next one closes it.
	function toggleGroup(id: string) {
		clearTimeout(hoverTimer);
		if (openGroup === id && pinned) {
			openGroup = undefined;
			pinned = false;
		} else {
			openGroup = id;
			pinned = true;
		}
	}

	/** The menus sit in the bar (see site-header.css), where the mouse can open them by hovering. */
	function hovers(event: PointerEvent) {
		return event.pointerType === 'mouse' && matchMedia('(min-width: 941px)').matches;
	}

	function openOnHover(event: PointerEvent, id: string) {
		if (!hovers(event)) return;
		// Coming back to the open menu also calls off its closing.
		clearTimeout(hoverTimer);
		if (openGroup === id) return;

		const show = () => {
			openGroup = id;
			pinned = false;
		};
		// From one menu to the next the sheet changes at once. The first waits a moment, so a
		// pointer that only crosses the bar opens nothing.
		if (openGroup) show();
		else hoverTimer = setTimeout(show, 90);
	}

	function closeAfterHover(event: PointerEvent, id: string) {
		if (!hovers(event)) return;
		clearTimeout(hoverTimer);
		// The pause forgives a pointer that slips off the menu on its way to a link.
		hoverTimer = setTimeout(() => {
			if (openGroup === id && !pinned) openGroup = undefined;
		}, 160);
	}

	/**
	 * Lets the mouse open the menu `id` by hovering its group: the button and the sheet inside it.
	 * The button remains the control; hovering is a shortcut, so the group itself takes no role.
	 */
	function hoverOpens(id: string) {
		return (group: HTMLElement) => {
			const offEnter = on(group, 'pointerenter', (event) => openOnHover(event, id));
			const offLeave = on(group, 'pointerleave', (event) => closeAfterHover(event, id));
			return () => {
				offEnter();
				offLeave();
			};
		};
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
		{#each items as item (item.label)}
			{#if isMenu(item)}
				{@const expanded = openGroup === item.id}
				<!-- The name, the arrow and the sheet are one hover area: the sheet is inside the group. -->
				<div class="site-nav-group" {@attach hoverOpens(item.id)}>
					<!-- The name goes to the menu's page. The button beside it, arrow included, opens the sheet. -->
					<div class={['site-nav-head', expanded && 'open']}>
						<a
							class="site-nav-link"
							href={item.href}
							aria-current={item.current ? 'page' : undefined}
							onclick={hide}
						>
							{item.label}
						</a>
						<button
							class="site-nav-trigger"
							type="button"
							aria-label="{item.label} {menuLabel}"
							aria-expanded={expanded}
							aria-controls="{navId}-{item.id}"
							onclick={() => toggleGroup(item.id)}
						>
							<Icon name="chevron-down" size={15} />
						</button>
					</div>
					<div class="site-nav-panel" id="{navId}-{item.id}" hidden={!expanded}>
						<p class="site-nav-heading">{item.label}</p>
						<ul>
							{#each item.links as link (link.href)}
								<li>
									<!-- A click on the open page goes nowhere, so it closes the sheet itself. -->
									<a
										href={link.href}
										aria-current={link.current ? 'page' : undefined}
										onclick={hide}
									>
										<span>{link.label}</span>
										{#if link.note}<small>{link.note}</small>{/if}
									</a>
								</li>
							{/each}
						</ul>
					</div>
				</div>
			{:else}
				<a
					class="site-nav-link"
					href={item.href}
					aria-current={item.current ? 'page' : undefined}
					onclick={hide}
				>
					{item.label}
				</a>
			{/if}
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
