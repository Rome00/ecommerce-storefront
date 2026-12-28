<template>
  <section class="panel">
    <h1>My account</h1>
    <p class="my-5 text-muted">Manage your orders, addresses and profile.</p>
    <UiButton to="/account/orders">Order history</UiButton>
  </section>
</template>
<script setup lang="ts">
definePageMeta({ layout: 'account' })
useHead({ title: 'My account' })
</script>
