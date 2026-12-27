<script setup lang="ts">
definePageMeta({ layout: 'account' })
useHead({ title: 'Browsing history' })
</script>
<template>
  <section class="panel space-y-6">
    <h1>Browsing history</h1>
    <!-- Static route shell -->
    <div><NuxtLink class="text-brand" to="/products">Browse products →</NuxtLink></div>
  </section>
</template>
