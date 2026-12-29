<template>
  <section v-if="invalidLink" class="panel mx-auto my-8 max-w-md space-y-5 shadow-lg">
    <h1 class="text-2xl">Reset password</h1>
    <p role="alert" class="text-muted">
      This link is incomplete, expired or already used. Request a new link to reset your password.
    </p>
    <UiButton to="/forgot-password" class="w-full">Request a new link</UiButton>
  </section>
  <ShopAuthForm
    v-else
    title="Reset password"
    :fields="['Password', 'Confirm Password']"
    action="Reset password"
    :pending="pending"
    :errors="errors"
    @submit="resetPassword"
  >
    <template #before-submit>
      <p class="text-sm text-muted">Use at least 8 characters for your new password.</p>
    </template>
    <NuxtLink to="/login">Sign in</NuxtLink>
    <NuxtLink to="/forgot-password">Request a new link</NuxtLink>
  </ShopAuthForm>
</template>

<script setup lang="ts">
import { FetchError } from 'ofetch'

definePageMeta({ key: (route) => route.fullPath })
useHead({
  title: 'Reset password',
  meta: [
    { name: 'referrer', content: 'no-referrer' },
    { name: 'robots', content: 'noindex' },
  ],
})

const { email, token } = useRoute().query
const api = useApi()
const toast = useToastStore()
const pending = ref(false)
const errors = ref<Record<string, string[]>>({})
const invalidLink = ref(
  typeof email !== 'string' || !email.trim() || typeof token !== 'string' || !token.trim(),
)

async function resetPassword(values: Record<string, string>) {
  if (pending.value || invalidLink.value) return
  errors.value = {}
  if (values.password !== values.password_confirmation) {
    errors.value.password_confirmation = ['Passwords do not match.']
    return
  }

  pending.value = true
  try {
    const result = await api.post<{ message: string }>(API_PATHS.AUTH.RESET_PASSWORD, {
      email,
      token,
      password: values.password,
      password_confirmation: values.password_confirmation,
    })
    toast.success(result.message)
  } catch (error) {
    if (error instanceof FetchError && error.status === 422) {
      const fields = error.data?.errors
      if (fields?.password?.length || fields?.password_confirmation?.length) {
        errors.value = fields
      } else {
        invalidLink.value = true
      }
    } else if (error instanceof FetchError && error.status === 419) {
      toast.warning('Your session expired. Please try again.')
    } else {
      toast.error('Could not reset your password. Please try again.')
    }
    return
  } finally {
    pending.value = false
  }

  await navigateTo('/login', { replace: true })
}
</script>
