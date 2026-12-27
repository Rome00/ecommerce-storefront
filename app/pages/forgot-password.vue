<script setup lang="ts">
useHead({ title: 'Forgot password' })
</script>
<template>
  <ShopAuthForm title="Forgot password" :fields="['Email']" action="Send reset link">
    <NuxtLink to="/login">Sign in</NuxtLink>
  </ShopAuthForm>
</template>
