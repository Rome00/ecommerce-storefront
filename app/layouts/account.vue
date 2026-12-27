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
      </nav>
      <slot />
    </div>
  </NuxtLayout>
</template>
