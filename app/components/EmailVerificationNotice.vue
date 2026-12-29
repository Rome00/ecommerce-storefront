<template>
  <aside
    v-if="auth.user && !auth.user.email_verified_at"
    class="flex flex-wrap items-center justify-between gap-4 rounded border border-amber-300 bg-amber-50 p-5"
  >
    <div class="min-w-0 flex-1 basis-64">
      <h2 class="font-semibold">Verify your email address</h2>
      <p class="mt-1 text-sm wrap-anywhere">
        Open the verification link we sent to <strong>{{ auth.user.email }}</strong>. If you can’t
        find it, check your spam folder.
      </p>
    </div>
    <button
      type="button"
      class="cursor-pointer rounded bg-brand px-4 py-3 text-sm font-semibold text-white hover:underline disabled:opacity-60"
      :disabled="sending"
      @click="resend"
    >
      {{ sending ? 'Sending…' : 'Resend verification email' }}
    </button>
  </aside>
</template>
<script setup lang="ts">
import { FetchError } from 'ofetch'
const auth = useAuthStore()
const api = useApi()
const toast = useToastStore()
const route = useRoute()
const { $csrfCookie } = useNuxtApp()
const sending = ref(false)

async function resend() {
  if (sending.value) return
  sending.value = true
  try {
    await $csrfCookie()
    const result = await api.post<{ message: string }>(API_PATHS.AUTH.RESEND_VERIFICATION)
    toast.success(result.message)
    await refreshStatus()
  } catch (error) {
    toast.error(
      error instanceof FetchError && error.status === 429
        ? 'Too many requests. Wait a minute before trying again.'
        : 'Could not resend the email. Please try again.',
    )
  } finally {
    sending.value = false
  }
}

async function refreshStatus() {
  if (auth.user && !auth.user.email_verified_at) {
    try {
      await auth.restore()
    } catch {
      // Keep the current state until the next refresh.
    }
  }
}

onMounted(async () => {
  window.addEventListener('focus', refreshStatus)
  if (route.query.verified !== '1') return
  await refreshStatus()
  if (auth.user?.email_verified_at) toast.success('Your email address has been verified.')
  const query = { ...route.query }
  delete query.verified
  await navigateTo({ path: route.path, query }, { replace: true })
})
onUnmounted(() => window.removeEventListener('focus', refreshStatus))
</script>
