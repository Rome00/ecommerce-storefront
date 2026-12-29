<template>
  <div v-if="hero && phone && audio" class="grid gap-6 xl:grid-cols-[2.06fr_1fr]">
    <section
      class="relative flex min-h-96 flex-col items-center overflow-hidden rounded-md bg-mist px-6 py-12 sm:flex-row sm:px-12 xl:h-130"
    >
      <div class="relative z-10 sm:w-1/2">
        <p class="flex items-center gap-2 font-semibold text-brand uppercase">
          <span class="w-6 border-t-2" />The best place to play
        </p>
        <h1 class="my-4 text-4xl font-semibold lg:text-5xl">MacBook Pro</h1>
        <p class="mb-6 max-w-xs text-lg text-muted">
          A stunning 14-inch Liquid Retina XDR display. Power for your biggest ideas.
        </p>
        <UiButton :to="hero.href">Shop now</UiButton>
      </div>
      <div class="relative w-full sm:w-1/2">
        <img :src="hero.image" :alt="hero.name" class="w-full scale-110" />
        <span
          class="absolute top-0 right-0 grid size-22 place-items-center rounded-full border-4 border-white bg-skyline text-xl font-semibold text-white"
          >${{ hero.price }}</span
        >
      </div>
    </section>
    <div class="grid gap-6 sm:grid-cols-2 xl:grid-cols-1">
      <section
        class="relative flex min-h-62 items-center overflow-hidden rounded-md bg-ink p-7 text-white"
      >
        <img
          :src="phone.image"
          :alt="phone.name"
          class="absolute -right-12 -bottom-10 w-3/5 max-w-72 -rotate-12"
        />
        <UiBadge class="absolute top-5 right-5 text-ink">29% off</UiBadge>
        <div class="relative">
          <p class="font-medium text-sun uppercase">Summer sales</p>
          <h2 class="mt-2 mb-5 max-w-44">iPhone 13 Pro<br />128 GB</h2>
          <UiButton :to="phone.href">Shop now</UiButton>
        </div>
      </section>
      <section class="flex min-h-62 items-center rounded-md bg-mist p-4">
        <img :src="audio.image" :alt="audio.name" class="w-[46%]" />
        <div>
          <h2>AirPods Max</h2>
          <p class="my-3 text-lg font-semibold text-brand">${{ audio.price }} USD</p>
          <UiButton :to="audio.href">Shop now</UiButton>
        </div>
      </section>
    </div>
  </div>
  <section
    class="mt-6 grid gap-y-5 rounded border border-line py-6 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-line"
  >
    <div v-for="service in services" :key="service.title" class="flex items-center gap-4 px-6">
      <component :is="service.icon" class="size-10 shrink-0 text-muted" />
      <div>
        <h3 class="font-medium uppercase">{{ service.title }}</h3>
        <p class="mt-1 text-muted">{{ service.detail }}</p>
      </div>
    </div>
  </section>
  <div class="mt-16 mb-6 flex items-center justify-between">
    <h2>Recently Updated</h2>
    <NuxtLink to="/products" class="font-semibold text-brand">Browse all products →</NuxtLink>
  </div>
  <p v-if="error" role="alert">
    Could not load products.
    <button class="text-brand underline" @click="refresh()">Try again</button>
  </p>
  <ShopProductGrid v-else-if="cards.length" :items="cards.slice(0, 4)" />
  <p v-else>No products available yet.</p>
  <h2 class="mt-16 mb-6 text-center">Shop by Category</h2>
  <div class="grid grid-cols-2 gap-4 md:grid-cols-4">
    <NuxtLink
      v-for="category in categories"
      :key="category"
      :to="{ path: '/products', query: { category } }"
      class="panel text-center font-semibold hover:border-action"
    >
      <img
        :src="products.find((p) => p.category === category)?.image"
        alt=""
        class="mx-auto mb-3 size-28"
      />{{ category }}
    </NuxtLink>
  </div>
  <h2 v-if="cards.length > 4" class="mt-16 mb-6">More Products</h2>
  <ShopProductGrid v-if="cards.length > 4" :items="cards.slice(4)" />
</template>
<script setup lang="ts">
import type { ProductPage } from '~/interfaces/Product'
import { products, categories } from '~/data/catalog'
import {
  TruckIcon,
  TrophyIcon,
  CreditCardIcon,
  ChatBubbleLeftRightIcon,
} from '@heroicons/vue/24/outline'
useHead({ title: 'Electronics store' })
const api = useApi()
const { data, error, refresh } = await useAsyncData('home-products', () =>
  api.get<ProductPage>(API_PATHS.PRODUCTS.LIST, { params: { per_page: 8 } }),
)
const cards = computed(() => data.value?.data.map(catalogCard) ?? [])
const [hero, phone, audio] = products
const services = [
  { icon: TruckIcon, title: 'Fastest delivery', detail: 'Delivery in 24 hours' },
  { icon: TrophyIcon, title: '24 hours return', detail: '100% money-back guarantee' },
  { icon: CreditCardIcon, title: 'Secure payment', detail: 'Your money is safe' },
  { icon: ChatBubbleLeftRightIcon, title: 'Support 24/7', detail: 'Live contact and messages' },
]
</script>
