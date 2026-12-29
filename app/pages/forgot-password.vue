<template>
  <ShopAuthForm
    title="Forgot password"
    :fields="['Email']"
    action="Send reset link"
    @submit="recoverPassword"
    :pending="isSubmitting"
    :errors="errors"
  >
    <NuxtLink to="/login">Sign in</NuxtLink>
  </ShopAuthForm>
</template>
<script setup lang="ts">
import { FetchError } from 'ofetch'
useHead({ title: 'Forgot password' })
const api = useApi()

const toast = useToastStore()
const errors = ref<Record<string, string[]>>({})
const isSubmitting = ref(false)

async function recoverPassword(values: Record<string, string>) {
  if (isSubmitting.value) return
  errors.value = {}
  const email = values.email?.trim()
  if (!email) {
    errors.value.email = ['Enter your email address.']
    return
  }
  isSubmitting.value = true
  try {
    const response = await api.post<{ message: string }>(API_PATHS.AUTH.FORGOT_PASSWORD, { email })
    toast.success(response.message)
  } catch (error) {
    if (error instanceof FetchError && error.status === 422 && error.data?.errors?.email?.length) {
      errors.value.email = error.data.errors.email
    } else {
      toast.error('Could not request a reset link. Please try again.')
    }
  } finally {
    isSubmitting.value = false
  }
}
</script>
