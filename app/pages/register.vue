<template>
  <ShopAuthForm
    title="Sign up"
    :fields="['Name', 'Email', 'Password', 'Confirm Password']"
    action="Sign up"
    :pending="pending"
    :errors="errors"
    @submit="handleSubmit"
  >
    <NuxtLink to="/login">Sign in</NuxtLink>
  </ShopAuthForm>
</template>
<script setup lang="ts">
useHead({ title: 'Sign up' })
const auth = useAuthStore()
const { pending, errors, handleSubmit } = useAuthForm(
  (values) =>
    auth.register({
      name: values.name?.trim() ?? '',
      email: values.email?.trim() ?? '',
      password: values.password ?? '',
      password_confirmation: values.password_confirmation ?? '',
    }),
  'Your account has been created.',
)
</script>
