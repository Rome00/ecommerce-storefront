<script setup lang="ts">
import { products } from '~/data/catalog'
</script>
<template>
  <aside class="panel space-y-5">
    <h2>Order summary</h2>
    <p>{{ products[0]?.name }} × 1</p>
    <p class="flex justify-between border-y border-line py-4">
      Total <strong>${{ products[0]?.price }}</strong>
    </p>
    <slot />
  </aside>
</template>
