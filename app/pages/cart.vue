<script setup lang="ts">
import { products } from '~/data/catalog'
useHead({ title: 'Shopping cart' })
</script>
<template>
  <div class="grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
    <section class="panel">
      <h1>Shopping cart</h1>
      <div
        v-for="p in products.slice(0, 1)"
        :key="p.slug"
        class="my-6 flex items-center gap-4 border-y border-line py-4"
      >
        <img :src="p.image" alt="" class="size-20" /><NuxtLink :to="p.href">{{ p.name }}</NuxtLink
        ><span class="ml-auto">${{ p.price }}</span>
      </div>
      <NuxtLink to="/products" class="text-brand">← Return to shop</NuxtLink>
    </section>
    <ShopSummary><UiButton to="/checkout">Proceed to checkout</UiButton></ShopSummary>
  </div>
</template>
