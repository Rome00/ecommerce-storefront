<template>
  <NuxtLink
    :to="product.href"
    class="group relative flex flex-col rounded-[3px] border border-line bg-white p-3 transition hover:border-action hover:shadow-lg sm:p-4"
  >
    <ShopProductImage
      :src="product.image"
      :alt="product.name"
      lazy
      class="mb-4 aspect-[208/188] w-full"
    />
    <span
      v-if="product.discount && product.discount > 0"
      class="absolute top-3 left-3 rounded-xs bg-[#efd33d] px-2.5 py-1.5 text-xs leading-[14px] font-semibold text-ink"
    >
      {{ product.discount }}% OFF
    </span>
    <div
      v-if="product.rating != null && product.reviews_count"
      class="mb-2 flex items-center gap-1 text-xs text-muted"
      :aria-label="product.rating + ' out of 5, ' + product.reviews_count + ' reviews'"
    >
      <div class="flex" aria-hidden="true">
        <component
          v-for="star in 5"
          :key="star"
          :is="star <= Math.round(product.rating) ? StarFilled : StarOutline"
          class="size-4"
          :class="star <= Math.round(product.rating) ? 'text-action' : 'text-[#adb7bc]'"
        />
      </div>
      ({{ product.reviews_count }})
    </div>
    <h3 class="mb-2 line-clamp-2 min-h-10 text-sm leading-5 wrap-anywhere group-hover:text-brand">
      {{ product.name }}
    </h3>
    <p class="mt-auto flex flex-wrap items-baseline gap-x-1 leading-5">
      <del v-if="product.discount && product.previous" class="text-[#929fa5]">{{
        formatPrice(product.previous)
      }}</del>
      <strong class="font-semibold text-skyline">{{ formatPrice(product.price) }}</strong>
    </p>
  </NuxtLink>
</template>
<script setup lang="ts">
import { StarIcon as StarFilled } from '@heroicons/vue/24/solid'
import { StarIcon as StarOutline } from '@heroicons/vue/24/outline'
import type { CatalogCard } from '~/utils/catalog'
defineProps<{ product: CatalogCard }>()
</script>
