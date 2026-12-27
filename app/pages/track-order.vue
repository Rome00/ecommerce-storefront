<script setup lang="ts">
useHead({ title: 'Track order' })
</script>
<template>
  <ShopAuthForm title="Track order" :fields="['Order ID', 'Email']" action="Track order">
    <NuxtLink to="/account/orders">Order history</NuxtLink>
  </ShopAuthForm>
</template>
