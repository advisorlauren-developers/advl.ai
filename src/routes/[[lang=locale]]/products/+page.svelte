<script lang="ts">
	import Eyebrow from '#lib/components/Eyebrow.svelte';
	import Link from '#lib/components/Link.svelte';
	import PageHeader from '#lib/components/PageHeader.svelte';
	import PageMeta from '#lib/components/PageMeta.svelte';
	import { t } from '#lib/i18n/index.ts';
	import type { PageProps } from './$types';

	// Each product is a folder in `content/products/` with its text and image.
	let { data }: PageProps = $props();
</script>

<PageMeta title={t('products.title')} description={t('products.description')} />

<PageHeader title={t('products.title')} description={t('products.description')}>
	<nav class="product-jump" aria-label={t('products.jump')}>
		{#each data.products as product (product.id)}
			<Link href="#{product.id}" variant="underline" icon="arrow-down">{product.name}</Link>
		{/each}
	</nav>
</PageHeader>

{#each data.products as product, index (product.id)}
	<section class="section product" id={product.id}>
		<div class="product-overview">
			<div>
				<Eyebrow marker>{String(index + 1).padStart(2, '0')} / {product.area}</Eyebrow>
				<h2 class="product-name">{product.name}</h2>
				{#if product.status}<p class="product-status">{product.status}</p>{/if}
				{#each product.intro as paragraph (paragraph)}
					<p class="body-text">{paragraph}</p>
				{/each}
			</div>
			<img
				class="product-image"
				src={product.image.src}
				alt={product.image.alt}
				width="1500"
				height="1000"
				loading={index === 0 ? 'eager' : 'lazy'}
				decoding="async"
			/>
		</div>

		{#each product.groups as group (group.title)}
			<div class="product-group">
				<h3>{group.title}</h3>
				<ul>
					{#each group.items as item (item.title)}
						<li>
							<h4>{item.title}</h4>
							<p>{item.text}</p>
						</li>
					{/each}
				</ul>
			</div>
		{/each}
	</section>
{/each}
