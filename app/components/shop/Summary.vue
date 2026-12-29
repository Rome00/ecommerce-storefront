<template>
  <aside class="panel space-y-5">
    <h2 class="text-xl">{{ title || 'Order summary' }}</h2>
    <div v-if="!title" class="space-y-3">
      <div v-for="item in cartItems" :key="item.slug" class="flex items-center gap-4">
        <img class="size-16" alt="" :src="item.image" />
        <div>
          {{ item.name }}
          <p class="mt-1 text-muted">
            1 × <strong class="text-brand">${{ item.price }}.00</strong>
          </p>
        </div>
      </div>
    </div>
    <dl class="space-y-3 text-muted">
      <div
        v-for="(v, k) in {
          Subtotal: '$' + subtotal + '.00',
          Shipping: 'Free',
          Discount: '$0.00',
          Tax: '$0.00',
        }"
        :key="k"
        class="flex justify-between"
      >
        <dt>{{ k }}</dt>
        <dd class="font-medium text-ink">{{ v }}</dd>
      </div>
    </dl>
    <p class="flex justify-between border-t border-line pt-4 text-base">
      Total <strong>${{ subtotal }}.00 USD</strong>
    </p>
    <slot />
  </aside>
</template>
<script setup lang="ts">
import { cartItems, subtotal } from '~/data/preview'
defineProps<{ title?: string }>()
</script>
