<template>
  <ShopAuthForm
    title="Sign in"
    :fields="['Email', 'Password']"
    action="Sign in"
    :pending="pending"
    :errors="errors"
    @submit="handleSubmit"
  >
    <template #before-submit>
      <label class="flex items-center gap-2">
        <input v-model="remember" type="checkbox" name="remember" class="size-4 accent-brand" />
        Remember me
      </label>
    </template>
    <NuxtLink to="/register">Create account</NuxtLink>
    <NuxtLink to="/forgot-password">Forgot password?</NuxtLink>
  </ShopAuthForm>
</template>
<script setup lang="ts">
useHead({ title: 'Sign in' })
const auth = useAuthStore()
const remember = ref(false)
const { pending, errors, handleSubmit } = useAuthForm(
  (values) =>
    auth.login({
      email: values.email?.trim() ?? '',
      password: values.password ?? '',
      remember: remember.value,
    }),
  'Welcome back! You’re signed in.',
)
</script>
