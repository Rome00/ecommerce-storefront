<template>
  <section class="panel">
    <h1>My account</h1>
    <p v-if="auth.user" class="mt-3 font-semibold">{{ auth.user.name }} · {{ auth.user.email }}</p>
    <p class="my-5 text-muted">Manage your orders, addresses and profile.</p>
    <UiButton to="/account/orders">Order history</UiButton>
  </section>
</template>
<script setup lang="ts">
definePageMeta({ layout: 'account' })
const auth = useAuthStore()
useHead({ title: 'My account' })
</script>
