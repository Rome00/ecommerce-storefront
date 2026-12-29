<template>
  <nav v-if="route.path !== '/'" aria-label="Breadcrumb" class="bg-mist">
    <ol class="wrap flex min-h-16 flex-wrap items-center gap-2 py-3 text-muted sm:min-h-18">
      <li>
        <NuxtLink to="/" class="flex items-center gap-2 hover:text-brand"
          ><HomeIcon class="size-4" />Home</NuxtLink
        >
      </li>
      <li v-for="part in crumbs" :key="part.path" class="flex items-center gap-2">
        <ChevronRightIcon class="size-3" />
        <span v-if="part.current" aria-current="page" class="font-medium text-brand">{{
          part.name
        }}</span>
        <NuxtLink v-else :to="part.path">{{ part.name }}</NuxtLink>
      </li>
    </ol>
  </nav>
</template>
<script setup lang="ts">
import { HomeIcon, ChevronRightIcon } from '@heroicons/vue/24/outline'
import { products } from '~/data/catalog'
const route = useRoute()
const labels: Record<string, string> = {
  products: 'Shop',
  cart: 'Shopping cart',
  account: 'My account',
  orders: 'Order history',
  history: 'Browsing history',
  login: 'Sign in',
  register: 'Sign up',
  faq: 'FAQs',
  'track-order-details': 'Order tracking',
}
const crumbs = computed(() => {
  const segments = route.path.split('/').filter(Boolean)
  return segments.map((part, i) => ({
    path: '/' + segments.slice(0, i + 1).join('/'),
    name:
      labels[part] ??
      products.find((p) => p.slug === part)?.name ??
      (part.charAt(0).toUpperCase() + part.slice(1)).replaceAll('-', ' '),
    current: i === segments.length - 1,
  }))
})
</script>
