<template>
  <section class="min-w-0 space-y-5">
    <h1>Browsing history</h1>
    <p class="text-muted">Preview · Sample products</p>
    <ShopProductGrid
      :items="products.slice(0, 4).map((item) => ({ ...item, discount: null, previous: null }))"
    />
  </section>
</template>
<script setup lang="ts">
import { products } from '~/data/catalog'
definePageMeta({ layout: 'account' })
useHead({ title: 'Browsing history' })
</script>
