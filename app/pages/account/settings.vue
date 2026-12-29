<template>
  <section class="panel space-y-6">
    <h1>Account settings</h1>
    <UiInput label="Display name" /><UiInput label="Email" type="email" /><UiButton disabled
      >Save changes</UiButton
    >
    <div><NuxtLink class="text-brand" to="/products">Browse products →</NuxtLink></div>
  </section>
</template>
<script setup lang="ts">
definePageMeta({ layout: 'account' })
useHead({ title: 'Account settings' })
</script>
