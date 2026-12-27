<script setup lang="ts">
useHead({ title: 'Thank you for your order' })
</script>
<template>
  <section class="panel space-y-6">
    <h1>Thank you for your order</h1>
    <!-- Static route shell -->
    <div><NuxtLink class="text-brand" to="/products">Browse products →</NuxtLink></div>
  </section>
</template>
