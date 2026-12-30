<script lang="ts">
	import { asset, resolve } from '$app/paths';
	import DemoDialog from '#lib/components/DemoDialog.svelte';
	import Link from '#lib/components/Link.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import PageMeta from '#lib/components/PageMeta.svelte';
	import PartBody from '#lib/components/PartBody.svelte';
	import Section from '#lib/components/Section.svelte';
	import { pageAddress, partId } from '#lib/content/address.ts';
	import { t } from '#lib/i18n/index.ts';
	import { localePrefix } from '#lib/i18n/locales.ts';
	import type { PageProps } from './$types';

	// The tasks come from `content/use-cases/<locale>.json`. A case study is an entry of
	// `content/pages/<locale>.json` whose path starts with "use-cases/".
	let { data }: PageProps = $props();

	let home = $derived(resolve(localePrefix(data.locale)));
	/** Address of the page or part at `path` in this locale. */
	const to = (path: string) => `${home}${pageAddress(path)}`;

	/** The case study with a demo to try. */
	const bladeStudy = 'use-cases/blade-inspection';
</script>

<PageMeta title={t('cases.label')} description={t('cases.lead')} />

<PageHeader label={t('cases.label')} title={t('cases.title')} description={t('cases.lead')} />

<!-- The tasks, two to a row. The header's menu jumps to each one. -->
<div class="section">
	<ul class="use-cases">
		{#each data.uses as use (use.id)}
			<li>
				<article class="use-case" id={use.id}>
					<span class="eyebrow">{use.area}</span>
					<h2>{use.title}</h2>
					<p class="use-case-question">{use.question}</p>
					<p class="use-case-text">{use.text}</p>
					<div class="section-links">
						<span class="eyebrow">{t('cases.products')}</span>
						{#each use.products as product (product.path)}
							<Link href={to(product.path)}>{product.label}</Link>
						{/each}
					</div>
					<!-- Where we met the task, and what that example did and did not cover. -->
					<div class="use-case-example">
						<h3>{use.example.title}</h3>
						<p>{use.example.text}</p>
						{#if use.study}
							<Link href={to(use.study.path)}>{t('cases.results')}</Link>
						{/if}
					</div>
				</article>
			</li>
		{/each}
	</ul>
</div>

{#snippet demo()}
	<DemoDialog
		src={asset('demos/blade.html')}
		title={t('demo.frame')}
		label={t('demo.action')}
		bar={t('demo.bar')}
		closeLabel={t('demo.close')}
	/>
{/snippet}

<!-- An example reported in full. A task above links to its own. -->
{#each data.studies as study (study.path)}
	<Section id={partId(study.path)} label={study.label} title={study.name} layout="split">
		<PartBody part={study} actions={study.path === bladeStudy ? demo : undefined} />
	</Section>
{/each}
