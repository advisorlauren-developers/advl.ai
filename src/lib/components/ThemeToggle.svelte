<script lang="ts">
	import { onMount } from 'svelte';
	import { MediaQuery } from 'svelte/reactivity';
	import Icon from './Icon.svelte';
	import { t } from '#lib/i18n/index.ts';

	type Theme = 'light' | 'dark';

	// The theme a visitor picked, kept for a year. Without the cookie the site follows the device's
	// setting. The script in src/app.html reads it before the page paints, so keep the name and the
	// values in step with it.
	const themeCookie = { name: 'theme', maxAge: 60 * 60 * 24 * 365 } as const;

	const deviceDark = new MediaQuery('(prefers-color-scheme: dark)', false);

	/** The theme picked on this device, or nothing while the site follows the device. */
	let picked = $state<Theme>();
	let dark = $derived(picked ? picked === 'dark' : deviceDark.current);

	// app.html has already applied the cookie to the page; show the same theme on the button.
	onMount(() => {
		const theme = document.documentElement.dataset.theme;
		if (theme === 'light' || theme === 'dark') picked = theme;
	});

	function toggle() {
		picked = dark ? 'light' : 'dark';
		document.documentElement.dataset.theme = picked;
		const secure = location.protocol === 'https:' ? '; secure' : '';
		document.cookie = `${themeCookie.name}=${picked}; path=/; max-age=${themeCookie.maxAge}; samesite=lax${secure}`;
	}
</script>

<!-- One button switches between light and dark. It is pressed while the page is dark. -->
<button
	class="theme-toggle"
	type="button"
	aria-label={t('theme.dark')}
	title={t('theme.dark')}
	aria-pressed={dark}
	onclick={toggle}
>
	<Icon name={dark ? 'moon' : 'sun'} size={20} />
</button>
