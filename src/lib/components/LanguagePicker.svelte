<script lang="ts">
	import { tick } from 'svelte';
	import Icon from './Icon.svelte';

	type Language = {
		/** BCP 47 code, such as "ko" or "en". */
		code: string;
		/** Name in its own language, such as "한국어". Shown on the trigger and in the list. */
		name: string;
	};

	type Props = {
		languages: Language[];
		/** Code of the selected language. */
		value: string;
		/** Accessible name of the trigger, such as "Select language". */
		label: string;
		onchange?: (code: string) => void;
	};

	let { languages, value = $bindable(), label, onchange }: Props = $props();

	const listId = $props.id();

	let open = $state(false);
	let root: HTMLElement;
	let trigger: HTMLButtonElement;
	let list: HTMLElement;

	let current = $derived(languages.find((language) => language.code === value));
	let triggerLabel = $derived(current ? `${label} · ${current.name}` : label);

	function items() {
		return Array.from(list.querySelectorAll('button'));
	}

	function show(focusLast = false) {
		open = true;
		// The list is still hidden until the DOM updates, so move focus after that.
		void tick().then(() =>
			items()
				.at(focusLast ? -1 : 0)
				?.focus({ preventScroll: true })
		);
	}

	function hide(returnFocus = false) {
		open = false;
		if (returnFocus) trigger.focus({ preventScroll: true });
	}

	function select(code: string) {
		value = code;
		onchange?.(code);
		hide(true);
	}

	function onTriggerKeydown(event: KeyboardEvent) {
		if (event.key !== 'ArrowUp' && event.key !== 'ArrowDown') return;
		event.preventDefault();
		show(event.key === 'ArrowUp');
	}

	// Arrow keys wrap around the list; Home and End jump to its ends.
	function onItemKeydown(event: KeyboardEvent) {
		const all = items();
		const index = all.indexOf(event.currentTarget as HTMLButtonElement);
		const targets: Record<string, number> = {
			ArrowUp: (index + all.length - 1) % all.length,
			ArrowDown: (index + 1) % all.length,
			Home: 0,
			End: all.length - 1
		};
		const target = targets[event.key];
		if (target === undefined) return;
		event.preventDefault();
		all[target].focus();
	}

	function closeWhenOutside(event: Event) {
		if (open && !root.contains(event.target as Node)) hide();
	}

	function closeOnEscape(event: KeyboardEvent) {
		if (open && event.key === 'Escape') hide(true);
	}
</script>

<svelte:document
	onpointerdown={closeWhenOutside}
	onfocusin={closeWhenOutside}
	onkeydown={closeOnEscape}
/>

<div class="dropdown" bind:this={root}>
	<button
		class="dropdown-trigger"
		type="button"
		aria-expanded={open}
		aria-controls={listId}
		aria-label={triggerLabel}
		onclick={() => (open ? hide() : show())}
		onkeydown={onTriggerKeydown}
		bind:this={trigger}
	>
		<Icon name="globe" size={18} />
		<span lang={current?.code}>{current?.name ?? value}</span>
	</button>
	<div class="dropdown-list" id={listId} hidden={!open} bind:this={list}>
		{#each languages as language (language.code)}
			<button
				class="dropdown-item"
				type="button"
				lang={language.code}
				aria-pressed={language.code === value}
				onclick={() => select(language.code)}
				onkeydown={onItemKeydown}
			>
				{language.name}
				<Icon name="check" size={16} />
			</button>
		{/each}
	</div>
</div>
