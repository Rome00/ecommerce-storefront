<template>
  <h1 class="sr-only">Compare products</h1>
  <div
    class="my-5 overflow-x-auto rounded border border-line md:my-10"
    tabindex="0"
    aria-label="Product comparison"
  >
    <table class="w-full min-w-190 text-left">
      <thead>
        <tr>
          <th class="w-1/5"><span class="sr-only">Features</span></th>
          <th v-for="phone in phones" :key="phone.slug" scope="col" class="w-[27%]">
            <NuxtLink :to="phone.href" class="block hover:text-brand">
              <img
                :src="phone.image"
                alt=""
                class="mx-auto mb-4 size-44 object-contain xl:size-60"
              />
              {{ phone.name }}
            </NuxtLink>
            <div class="mt-4 flex items-center gap-2">
              <UiButton disabled class="grow px-2"
                ><ShoppingCartIcon class="size-5" />Add to cart</UiButton
              >
              <NuxtLink
                to="/wishlist"
                aria-label="View wishlist"
                class="rounded border border-action/50 p-2.5 text-action"
                ><HeartIcon class="size-5"
              /></NuxtLink>
            </div>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="row.label">
          <th scope="row">{{ row.label }}</th>
          <td v-for="p in phones" :key="p.slug" :class="row.color">{{ row.value(p) }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
<script setup lang="ts">
import { ShoppingCartIcon, HeartIcon } from '@heroicons/vue/24/outline'
import { phones } from '~/data/preview'
import type { Product } from '~/data/catalog'
useHead({ title: 'Compare products' })
const rows = [
  {
    label: 'Price',
    value: (p: Product) => '$' + p.price + '.00',
    color: 'font-semibold text-lg text-brand',
  },
  { label: 'Sold by', value: () => 'Dealport' },
  { label: 'Brand', value: (p: Product) => p.brand },
  { label: 'Category', value: (p: Product) => p.category },
  {
    label: 'Availability',
    value: () => 'In stock',
    color: 'uppercase text-green-700 font-semibold',
  },
]
</script>
<style scoped>
th,
td {
  padding: 16px 20px;
  border-inline-start: 1px solid var(--color-line);
}
th:first-child {
  border: 0;
}
tbody th {
  font-weight: 500;
}
tbody tr:nth-child(odd) {
  background: var(--color-mist);
}
</style>
