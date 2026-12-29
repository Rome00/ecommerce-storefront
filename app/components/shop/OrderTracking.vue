<template>
  <section class="rounded border border-line">
    <div class="p-5 md:p-8">
      <div
        class="flex flex-wrap items-center justify-between gap-3 rounded border border-yellow-200 bg-[#fdfae7] p-5"
      >
        <div>
          <h2 class="text-xl">#{{ demoOrder.id }}</h2>
          <p class="mt-2 text-muted">
            {{ cartItems.length }} products · Order placed on {{ demoOrder.date }}
          </p>
        </div>
        <strong class="text-2xl text-brand">${{ demoOrder.total }}.00</strong>
      </div>
      <p class="my-6 text-muted">Expected arrival <strong class="text-ink">23 Jan 2026</strong></p>
      <ol class="relative grid grid-cols-4 py-3 text-center text-xs sm:text-sm">
        <li
          v-for="(step, index) in steps"
          :key="step.label"
          class="relative flex flex-col items-center gap-3"
        >
          <span
            v-if="index"
            class="absolute top-2.5 right-1/2 h-1 w-full"
            :class="index === 1 ? 'bg-action' : 'bg-orange-100'"
          />
          <span
            class="z-10 grid size-6 place-items-center rounded-full border-2 border-action"
            :class="index < 2 ? 'bg-action' : 'bg-white'"
            ><CheckIcon v-if="!index" class="size-4 text-white"
          /></span>
          <component
            :is="step.icon"
            class="size-8"
            :class="index < 2 ? 'text-brand' : 'text-gray-400'"
          />
          <span :class="index < 2 ? 'font-semibold' : 'text-muted'">{{ step.label }}</span>
        </li>
      </ol>
    </div>
    <div class="space-y-5 border-t border-line p-5 md:p-8">
      <h2 class="text-lg">Order activity</h2>
      <div v-for="step in activity" :key="step.text" class="flex items-center gap-4">
        <span class="rounded border border-blue-100 bg-blue-50 p-3 text-brand"
          ><component :is="step.icon" class="size-5"
        /></span>
        <div>
          {{ step.text }}
          <p class="mt-1 text-xs text-muted">{{ demoOrder.date }} · {{ step.time }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
<script setup lang="ts">
import {
  ClipboardDocumentListIcon,
  CubeIcon,
  TruckIcon,
  CheckBadgeIcon,
  CheckIcon,
} from '@heroicons/vue/24/outline'
import { cartItems, demoOrder } from '~/data/preview'
const steps = [
  { label: 'Order placed', icon: ClipboardDocumentListIcon },
  { label: 'Packaging', icon: CubeIcon },
  { label: 'On the road', icon: TruckIcon },
  { label: 'Delivered', icon: CheckBadgeIcon },
]
const activity = [
  { text: 'Your order is being packed.', time: '8:10 PM', icon: CubeIcon },
  { text: 'Order confirmed.', time: '7:32 PM', icon: ClipboardDocumentListIcon },
]
</script>
