<template>
  <section class="min-w-0 rounded border border-line">
    <h1 class="p-5 text-xl">{{ wishlist ? 'Wishlist' : 'Shopping cart' }}</h1>
    <div
      class="hidden bg-mist px-5 py-3 text-xs font-medium text-muted uppercase md:grid"
      :class="grid"
    >
      <span>Products</span><span>Price</span
      ><span>{{ wishlist ? 'Stock status' : 'Quantity' }}</span
      ><span>{{ wishlist ? 'Actions' : 'Subtotal' }}</span>
    </div>
    <div
      v-for="item in items"
      :key="item.slug"
      class="grid grid-cols-3 items-center gap-y-3 border-b border-line px-5 py-4"
      :class="grid"
    >
      <NuxtLink
        :to="item.href"
        class="col-span-3 flex items-center gap-4 pr-3 font-medium hover:text-brand md:col-span-1"
      >
        <img :src="item.image" alt="" class="size-18 object-contain" />{{ item.name }}
      </NuxtLink>
      <span class="text-muted">${{ item.price }}.00</span>
      <template v-if="wishlist">
        <span class="text-xs font-semibold text-green-700 uppercase">In stock</span>
        <UiButton disabled class="px-2 text-xs">Add to cart</UiButton>
      </template>
      <template v-else>
        <span
          class="inline-flex w-fit items-center gap-3 rounded border border-line px-3 py-2"
          aria-label="Quantity 1"
          ><MinusIcon class="size-3" />01<PlusIcon class="size-3"
        /></span>
        <strong class="text-right md:text-left">${{ item.price }}.00</strong>
      </template>
    </div>
    <div class="flex flex-wrap items-center justify-between gap-4 p-5">
      <NuxtLink
        to="/products"
        class="border-2 border-skyline px-4 py-3 font-semibold text-brand uppercase"
        >← Return to shop</NuxtLink
      >
      <NuxtLink :to="wishlist ? '/compare' : '/wishlist'" class="font-semibold text-brand"
        >{{ wishlist ? 'Compare products' : 'View wishlist' }} →</NuxtLink
      >
    </div>
  </section>
</template>
<script setup lang="ts">
import { MinusIcon, PlusIcon } from '@heroicons/vue/24/outline'
import type { Product } from '~/data/catalog'
defineProps<{ items: Product[]; wishlist?: boolean }>()
const grid = 'md:grid-cols-[minmax(0,3fr)_1fr_1.4fr_1.25fr]'
</script>
