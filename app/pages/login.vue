<script setup lang="ts">
useHead({ title: 'Sign in' })
</script>
<template>
  <ShopAuthForm title="Sign in" :fields="['Email', 'Password']" action="Sign in">
    <NuxtLink to="/register">Create account</NuxtLink
    ><NuxtLink to="/forgot-password">Forgot password?</NuxtLink>
  </ShopAuthForm>
</template>
