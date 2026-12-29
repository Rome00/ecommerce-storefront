<template>
  <NuxtLayout name="default">
    <div class="grid items-start gap-6 md:grid-cols-[240px_minmax(0,1fr)]">
      <nav class="grid rounded border border-line py-3">
        <NuxtLink
          v-for="(label, path) in {
            '/account': 'Dashboard',
            '/account/orders': 'Order history',
            '/track-order': 'Track order',
            '/cart': 'Shopping cart',
            '/wishlist': 'Wishlist',
            '/account/addresses': 'Addresses',
            '/account/payment': 'Payment options',
            '/account/history': 'Browsing history',
            '/account/settings': 'Settings',
          }"
          :key="path"
          :to="path"
          exact-active-class="bg-action text-white"
          class="px-6 py-3 hover:underline"
          >{{ label }}</NuxtLink
        >
        <button
          type="button"
          :disabled="pending"
          class="cursor-pointer px-6 py-3 text-left text-brand hover:underline"
          @click="signOut"
        >
          {{ pending ? 'Signing out…' : 'Sign out' }}
        </button>
      </nav>
      <div class="min-w-0 space-y-6">
        <EmailVerificationNotice />
        <slot />
      </div>
    </div>
  </NuxtLayout>
</template>
<script setup lang="ts">
const auth = useAuthStore()
const pending = ref(false)
const toast = useToastStore()
async function signOut() {
  if (pending.value) return
  pending.value = true
  try {
    await auth.logout()
  } catch {
    toast.error('Could not sign out. Try again.')
    return
  } finally {
    pending.value = false
  }
  toast.success('You’re signed out.')
  await navigateTo('/login', { replace: true })
}
</script>
