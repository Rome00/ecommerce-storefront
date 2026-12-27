<script setup lang="ts">
import type { Product } from '~/data/catalog'
defineProps<{ items: Product[] }>()
</script>
<template>
  <div class="grid grid-cols-2 gap-4 lg:grid-cols-4">
    <ShopProductCard v-for="item in items" :key="item.slug" :product="item" />
  </div>
</template>
