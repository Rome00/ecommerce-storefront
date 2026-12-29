<template>
  <NuxtLayout name="default">
    <div class="grid items-start gap-6 md:grid-cols-[240px_1fr]">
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
        <p v-if="failed" role="alert" class="px-6 text-red-700">Could not sign out. Try again.</p>
      </nav>
      <slot />
    </div>
  </NuxtLayout>
</template>
<script setup lang="ts">
const auth = useAuthStore()
const pending = ref(false)
const failed = ref(false)
async function signOut() {
  if (pending.value) return
  pending.value = true
  failed.value = false
  try {
    await auth.logout()
  } catch {
    failed.value = true
    return
  } finally {
    pending.value = false
  }
  await navigateTo('/login', { replace: true })
}
</script>
