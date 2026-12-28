<template>
  <section class="panel space-y-6">
    <h1>Wishlist</h1>
    <p class="text-muted">Your wishlist is empty.</p>
    <div><NuxtLink class="text-brand" to="/products">Browse products →</NuxtLink></div>
  </section>
</template>
<script setup lang="ts">
useHead({ title: 'Wishlist' })
</script>
