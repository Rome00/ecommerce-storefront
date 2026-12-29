<template>
  <div class="my-5 md:my-10"><ShopLineItems :items="products.slice(0, 5)" wishlist /></div>
</template>
<script setup lang="ts">
import { products } from '~/data/catalog'
useHead({ title: 'Wishlist' })
</script>
