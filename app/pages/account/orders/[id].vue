<template>
  <div class="space-y-5">
    <NuxtLink class="text-brand" to="/account/orders">← Order history</NuxtLink>
    <h1 class="text-xl">Order details · Sample order</h1>
    <ShopOrderTracking /><ShopSummary />
  </div>
</template>
<script setup lang="ts">
definePageMeta({ layout: 'account' })
useHead({ title: 'Order details' })
</script>
