<template>
  <section class="panel space-y-6">
    <h1>Compare products</h1>
    <p class="text-muted">Choose products to compare.</p>
    <div><NuxtLink class="text-brand" to="/products">Browse products →</NuxtLink></div>
  </section>
</template>
<script setup lang="ts">
useHead({ title: 'Compare products' })
</script>
