<script lang="ts">
	import Button from './Button.svelte';

	type Props = {
		/** Address of the demo, a page of its own shown in a frame. */
		src: string;
		/** Names the demo for screen readers. */
		title: string;
		/** Text of the button that opens the demo. */
		label: string;
		/** Short line in the bar above the demo. */
		bar: string;
		/** Text of the button that closes it. */
		closeLabel: string;
	};

	let { src, title, label, bar, closeLabel }: Props = $props();

	let dialog: HTMLDialogElement;
	// The demo is a large file, so it loads only when asked for and leaves with the dialog.
	let loaded = $state(false);

	function show() {
		loaded = true;
		dialog.showModal();
	}
</script>

<Button variant="accent" onclick={show}>{label}</Button>

<!-- Dark whatever the page's theme, like the demo inside it. Closing returns focus to the button. -->
<dialog
	class="demo-dialog"
	data-theme="dark"
	aria-label={title}
	bind:this={dialog}
	onclose={() => (loaded = false)}
>
	<form class="demo-dialog-bar" method="dialog">
		<span class="eyebrow">{bar}</span>
		<button>{closeLabel} ×</button>
	</form>
	{#if loaded}<iframe {src} {title}></iframe>{/if}
</dialog>
