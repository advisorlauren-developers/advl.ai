<script lang="ts">
	import Article from '#lib/components/Article.svelte';
	import PageMeta from '#lib/components/PageMeta.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<PageMeta title={data.policy.title} description={data.policy.summary} />

<Article policy={data.policy} />
