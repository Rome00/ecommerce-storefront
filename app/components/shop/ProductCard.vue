<template>
  <NuxtLink
    :to="product.href"
    class="block rounded border border-line p-4 transition hover:border-action hover:shadow-lg"
  >
    <img
      :src="product.image"
      :alt="product.name"
      loading="lazy"
      class="h-40 w-full object-contain"
    />
    <p class="mt-3 text-xs text-muted">{{ product.category }}</p>
    <h3 class="my-2 font-medium">{{ product.name }}</h3>
    <strong class="text-brand">${{ product.price }}</strong>
  </NuxtLink>
</template>
<script setup lang="ts">
import type { Product } from '~/data/catalog'
defineProps<{ product: Product }>()
</script>
