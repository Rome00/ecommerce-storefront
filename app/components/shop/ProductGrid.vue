<template>
  <div class="grid grid-cols-2 gap-4 lg:grid-cols-4">
    <ShopProductCard v-for="item in items" :key="item.slug" :product="item" />
  </div>
</template>
<script setup lang="ts">
import type { CatalogCard } from '~/utils/catalog'
defineProps<{ items: CatalogCard[] }>()
</script>
