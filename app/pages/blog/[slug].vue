<script setup lang="ts">
useHead({ title: 'Article' })
</script>
<template>
  <section class="panel space-y-6">
    <h1>Article</h1>
    <!-- Static route shell -->
    <div><NuxtLink class="text-brand" to="/products">Browse products →</NuxtLink></div>
  </section>
</template>
