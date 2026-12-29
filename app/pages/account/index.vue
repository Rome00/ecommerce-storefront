<template>
  <section class="min-w-0 space-y-6">
    <h1 class="text-2xl">Hello, {{ auth.user?.name }}</h1>
    <p class="text-muted">Manage your profile, addresses and recent orders.</p>
    <div class="grid gap-5 lg:grid-cols-2">
      <article class="panel space-y-4">
        <h2 class="text-sm uppercase">Account info</h2>
        <div class="flex items-center gap-3">
          <span
            class="grid size-12 shrink-0 place-items-center rounded-full bg-brand text-xl text-white"
            >{{ auth.user?.name.charAt(0).toUpperCase() }}</span
          >
          <div class="wrap-anywhere">
            <strong>{{ auth.user?.name }}</strong>
            <p class="text-muted">{{ auth.user?.email }}</p>
          </div>
        </div>
        <NuxtLink class="inline-block font-semibold text-brand" to="/account/settings"
          >Edit account →</NuxtLink
        >
      </article>
      <article class="panel space-y-4">
        <h2 class="text-sm uppercase">Billing address</h2>
        <p class="text-muted">Manage billing and shipping details for your next order.</p>
        <NuxtLink class="inline-block font-semibold text-brand" to="/account/addresses"
          >Manage addresses →</NuxtLink
        >
      </article>
    </div>
    <p class="text-xs text-muted">Order preview · Sample data</p>
    <ShopOrders recent />
  </section>
</template>
<script setup lang="ts">
definePageMeta({ layout: 'account' })
const auth = useAuthStore()
useHead({ title: 'My account' })
</script>
