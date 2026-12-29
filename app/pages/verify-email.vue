<template>
  <ShopAuthForm title="Verify email" :fields="['Verification code']" action="Verify email">
    <NuxtLink to="/login">Sign in</NuxtLink>
  </ShopAuthForm>
</template>
<script setup lang="ts">
useHead({ title: 'Verify email' })
</script>
