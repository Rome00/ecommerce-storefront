<template>
  <section v-if="product" class="grid items-start gap-10 md:grid-cols-2">
    <ShopProductImage
      :src="product.image_url"
      :alt="product.title"
      class="panel aspect-square w-full"
    />
    <div>
      <NuxtLink to="/products" class="text-brand">← All products</NuxtLink>
      <h1 class="my-5 wrap-anywhere">{{ product.title }}</h1>
      <div class="mb-6 flex flex-wrap items-center gap-3 border-b border-line pb-6">
        <strong class="text-2xl text-brand">{{ formatPrice(product.price) }}</strong>
        <template v-if="product.discount && product.compare_at_price">
          <del class="text-lg text-muted">{{ formatPrice(product.compare_at_price) }}</del>
          <span class="rounded-xs bg-sun px-2 py-1 font-semibold">{{ product.discount }}% OFF</span>
        </template>
      </div>
      <UiButton disabled>Add to cart</UiButton>
      <div v-if="product.description" class="mt-8">
        <h2 class="mb-3 text-base uppercase">Description</h2>
        <p class="leading-relaxed wrap-anywhere whitespace-pre-line text-muted">
          {{ product.description }}
        </p>
      </div>
    </div>
  </section>
</template>
<script setup lang="ts">
import type { ProductDetails } from '~/interfaces/Product'
definePageMeta({ key: (route) => route.path })
const api = useApi()
const slug = String(useRoute().params.slug)
if (!slug || slug === '.' || slug === '..' || slug.includes('/'))
  throw createError({ statusCode: 404 })
const { data, error } = await useAsyncData('product:' + slug, () =>
  api.get<{ data: ProductDetails }>(API_PATHS.PRODUCTS.DETAIL(encodeURIComponent(slug))),
)
if (error.value || !data.value?.data)
  throw createError({ statusCode: error.value?.statusCode === 404 ? 404 : 503 })
const product = data.value.data
useSeoMeta({
  title: product.title,
  description: product.description?.slice(0, 160),
  ogImage: product.image_url ?? undefined,
})
</script>
