<template>
  <section v-if="product" class="grid items-center gap-10 md:grid-cols-2">
    <img :src="product.image" :alt="product.name" class="panel w-full max-h-120 object-contain" />
    <div>
      <NuxtLink to="/products" class="text-brand">Shop / {{ product.category }}</NuxtLink>
      <h1 class="my-5">{{ product.name }}</h1>
      <p class="mb-6 text-2xl font-semibold text-brand">${{ product.price }}</p>
      <UiButton disabled>Add to cart</UiButton>
    </div>
  </section>
</template>
<script setup lang="ts">
import { products } from '~/data/catalog'
definePageMeta({ key: (route) => route.path })
const product = products.find((p) => p.slug === useRoute().params.slug)
if (!product) throw createError({ statusCode: 404, statusMessage: 'Product not found' })
useHead({ title: product.name })
</script>
