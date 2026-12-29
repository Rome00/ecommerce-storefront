<template>
  <section class="space-y-5">
    <h1>Addresses</h1>
    <div class="grid gap-5 xl:grid-cols-2">
      <section v-for="type in ['Billing', 'Shipping']" :key="type" class="panel space-y-5">
        <h2 class="text-lg">{{ type }} address</h2>
        <ShopAddressFields /><UiButton disabled>Save address</UiButton>
      </section>
    </div>
  </section>
</template>
<script setup lang="ts">
definePageMeta({ layout: 'account' })
useHead({ title: 'Addresses' })
</script>
