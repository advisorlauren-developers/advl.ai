<script lang="ts">
	import { t } from '#lib/i18n/index.ts';
	import Button from './Button.svelte';

	type Props = {
		/** Where inquiries go. */
		email: string;
		/** Subjects to choose from. The first is picked unless `topic` names another. */
		topics: { id: string; label: string }[];
		/** Id of the picked subject. */
		topic?: string;
	};

	let { email, topics, topic = $bindable() }: Props = $props();

	const selectId = $props.id();

	let picked = $derived(topics.find((item) => item.id === topic) ?? topics[0]);
	// The link opens a new message with the subject line already naming the topic.
	let href = $derived(
		`mailto:${email}?subject=${encodeURIComponent(t('contact.subject', { topic: picked.label }))}`
	);

	let copied = $state(false);

	async function copy() {
		// Some browsers refuse; the address is on screen to copy by hand.
		await navigator.clipboard.writeText(email).then(
			() => (copied = true),
			() => {}
		);
	}
</script>

<!--
	The start of an inquiry by email: pick a subject, then open a message to the company or copy
	its address. Nothing is sent or stored by the page itself.
-->
<div class="inquiry">
	<label class="field-label" for={selectId}>{t('contact.topic')}</label>
	<select
		class="select"
		id={selectId}
		value={picked.id}
		onchange={(event) => (topic = event.currentTarget.value)}
	>
		{#each topics as item (item.id)}
			<option value={item.id}>{item.label}</option>
		{/each}
	</select>
	<div class="inquiry-email">
		<!-- An email address, so there is no route to resolve. -->
		<!-- eslint-disable-next-line svelte/no-navigation-without-resolve -->
		<a {href}>{email}</a>
		<Button variant="accent" onclick={copy}>
			<span aria-live="polite">{copied ? t('contact.copied') : t('contact.copy')}</span>
		</Button>
	</div>
	<p class="inquiry-caution">{t('contact.caution')}</p>
</div>
