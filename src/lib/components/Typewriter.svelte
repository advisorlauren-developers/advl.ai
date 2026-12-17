<script lang="ts">
	type Props = {
		/** Lines typed one after another, each starting on a new line. */
		lines: string[];
		/** Text typed last in the accent color, such as a closing period. */
		accent?: string;
	};

	let { lines, accent }: Props = $props();

	type Letter = { text: string; order: number; hold: number; accent?: boolean };
	type Word = { letters: Letter[]; lineStart: boolean };

	/**
	 * Splits the text into words and numbers the letters in typing order; a space or a line break
	 * takes a beat too. `hold` is how many beats the cursor stays after a letter, until the next one.
	 */
	let typed = $derived.by(() => {
		const words: Word[] = [];
		const letters: Letter[] = [];
		let order = 0;
		const type = (text: string) => {
			const letter: Letter = { text, order: order++, hold: 1 };
			letters.push(letter);
			return letter;
		};

		for (const [lineIndex, line] of lines.entries()) {
			for (const [wordIndex, text] of line.split(/\s+/).filter(Boolean).entries()) {
				if (words.length > 0) order++;
				words.push({
					letters: Array.from(text, type),
					lineStart: lineIndex > 0 && wordIndex === 0
				});
			}
		}

		// The accent joins the last word, so it never wraps onto a line of its own.
		if (accent) {
			const letter = type(accent);
			letter.accent = true;
			const lastWord = words.at(-1);
			if (lastWord) lastWord.letters.push(letter);
			else words.push({ letters: [letter], lineStart: false });
		}

		for (const [index, letter] of letters.entries()) {
			const next = letters[index + 1];
			if (next) letter.hold = next.order - letter.order;
		}
		const last = letters.at(-1);
		return { words, last, length: last ? last.order + 1 : 0 };
	});
</script>

<!-- The length, in letters and spaces, lets a page type any text in a set time (see hero.css). -->
<span class="typewriter" style:--typewriter-length={typed.length}>
	<!-- Screen readers get the whole text at once; the letters below only show the typing. -->
	<span class="visually-hidden">{lines.join(' ')}{accent}</span>
	<!-- The line break between the block and the word leaves one space before every word. -->
	<span aria-hidden="true">
		{#each typed.words as word (word.letters[0].order)}
			{#if word.lineStart}<br />{/if}
			<span class="typewriter-word">
				{#each word.letters as letter (letter.order)}
					<svelte:element
						this={letter.accent ? 'em' : 'span'}
						class={['typewriter-letter', letter === typed.last && 'last']}
						style:--order={letter.order}
						style:--hold={letter.hold}
					>
						{letter.text}
					</svelte:element>
				{/each}
			</span>
		{/each}
	</span>
</span>
