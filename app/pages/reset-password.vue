<script setup lang="ts">
useHead({ title: 'Reset password' })
</script>
<template>
  <ShopAuthForm
    title="Reset password"
    :fields="['Password', 'Confirm Password']"
    action="Reset password"
  >
    <NuxtLink to="/login">Sign in</NuxtLink>
  </ShopAuthForm>
</template>
