<template>
  <section class="panel space-y-6">
    <h1>Order history</h1>
    <p class="text-muted">No orders yet.</p>
    <div><NuxtLink class="text-brand" to="/products">Browse products →</NuxtLink></div>
  </section>
</template>
<script setup lang="ts">
definePageMeta({ layout: 'account' })
useHead({ title: 'Order history' })
</script>
