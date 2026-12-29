<template>
  <ShopAuthForm
    title="Forgot password"
    :fields="['Email']"
    action="Send reset link"
    @submit="recoverPassword"
    :pending="isSubmitting"
  >
    <p v-if="errorMessage" role="alert" class="text-red-600">{{ errorMessage }}</p>
    <p v-else-if="statusMessage" role="status">{{ statusMessage }}</p>
    <NuxtLink to="/login">Sign in</NuxtLink>
  </ShopAuthForm>
</template>
<script setup lang="ts">
useHead({ title: 'Forgot password' })
const api = useApi()


const statusMessage = ref('')
const errorMessage = ref('')
const isSubmitting = ref(false)


async function recoverPassword(values: Record<string, string>) {
  if (isSubmitting.value) return
  const email = values.email?.trim()
  if (!email) {
    errorMessage.value = 'Enter your email address.'
    statusMessage.value = ''
    return
  }

  statusMessage.value = ''
  errorMessage.value = ''
  isSubmitting.value = true

  try {
    // TODO: submit email via $api and set statusMessage.value.
    await api.post(API_PATHS.AUTH.FORGOT_PASSWORD, {
      email
    })
  } catch (error) {
    errorMessage.value = error instanceof Error ? error.message : 'Could not send the reset link.'
  } finally {
    isSubmitting.value = false
  }
}
</script>
