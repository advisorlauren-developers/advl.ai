<script lang="ts" module>
	/**
	 * Ways to lay out the newsroom and publications lists: a grid of cards, rows with a picture, or
	 * rows of text alone with little space between them. feed.css draws each one.
	 */
	export type FeedView = 'grid' | 'list' | 'simple';
</script>

<script lang="ts">
	import { onMount } from 'svelte';
	import Icon from './Icon.svelte';
	import type { IconName } from './icons.ts';
	import { t, type MessageKey } from '#lib/i18n/index.ts';

	type Props = {
		/** Which list this is. Each keeps its own choice, so one page's pick leaves the other alone. */
		page: 'newsroom' | 'publications';
		/** The page's own layout, shown until a view is picked on this page. */
		defaultView: FeedView;
	};

	let { page, defaultView }: Props = $props();

	// The choice is kept in the browser under this key. app.html reads it too, to lay out the page in
	// the saved view before it shows, so keep the key, the page names and the view names in step
	// with it.
	let storageKey = $derived(`feed-view:${page}`);

	const options: { value: FeedView; label: MessageKey; icon: IconName }[] = [
		{ value: 'grid', label: 'feed.view.grid', icon: 'view-grid' },
		{ value: 'list', label: 'feed.view.list', icon: 'view-rows' },
		{ value: 'simple', label: 'feed.view.simple', icon: 'view-list' }
	];

	let saved = $state<FeedView>();
	let view = $derived(saved ?? defaultView);

	function isFeedView(value: unknown): value is FeedView {
		return options.some((option) => option.value === value);
	}

	// app.html applies the saved view when the site loads, but a link from the other list keeps that
	// list's view on the page root, so apply this page's own choice, or none, once it opens.
	onMount(() => {
		let value: string | null = null;
		try {
			value = localStorage.getItem(storageKey);
		} catch {
			// Storage can be blocked; the page keeps its own layout.
		}
		saved = isFeedView(value) ? value : undefined;
		const root = document.documentElement;
		if (saved) root.dataset.feedView = saved;
		else delete root.dataset.feedView;
	});

	function select(next: FeedView) {
		saved = next;
		document.documentElement.dataset.feedView = next;
		try {
			localStorage.setItem(storageKey, next);
		} catch {
			// Storage can be blocked. The view still changes, but is not kept for the next visit.
		}
	}
</script>

<!-- All three views show at once as icon buttons; the pressed one is the current view. -->
<div class="feed-toolbar">
	<div class="view-switch" role="group" aria-label={t('feed.view')}>
		{#each options as option (option.value)}
			<!-- The icons have no words, so the title names each view on hover too. -->
			<button
				type="button"
				aria-label={t(option.label)}
				title={t(option.label)}
				aria-pressed={option.value === view}
				onclick={() => select(option.value)}
			>
				<Icon name={option.icon} size={18} />
			</button>
		{/each}
	</div>
</div>
