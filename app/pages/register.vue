<script setup lang="ts">
useHead({ title: 'Sign up' })
</script>
<template>
  <ShopAuthForm
    title="Sign up"
    :fields="['Name', 'Email', 'Password', 'Confirm Password']"
    action="Sign up"
  >
    <NuxtLink to="/login">Sign in</NuxtLink>
  </ShopAuthForm>
</template>
