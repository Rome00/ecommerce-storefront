<template>
  <section class="min-w-0 rounded border border-line">
    <div class="flex flex-wrap items-center justify-between gap-2 p-5">
      <h2 class="text-lg">{{ recent ? 'Recent orders' : 'Order history' }}</h2>
      <NuxtLink v-if="recent" to="/account/orders" class="text-brand">View all →</NuxtLink>
      <span v-else class="text-xs text-muted">Sample order</span>
    </div>
    <div class="overflow-auto">
      <table class="w-full min-w-140 text-left">
        <thead class="bg-mist text-xs text-muted uppercase">
          <tr>
            <th
              v-for="label in ['Order ID', 'Status', 'Date', 'Total', 'Action']"
              :key="label"
              class="p-4 font-medium"
            >
              {{ label }}
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="[&_td]:p-4">
            <td>#{{ demoOrder.id }}</td>
            <td class="font-medium text-orange-700">Packaging</td>
            <td>{{ demoOrder.date }}</td>
            <td>${{ demoOrder.total }}.00</td>
            <td>
              <NuxtLink :to="'/account/orders/' + demoOrder.id" class="font-semibold text-brand"
                >View details →</NuxtLink
              >
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
<script setup lang="ts">
import { demoOrder } from '~/data/preview'
defineProps<{ recent?: boolean }>()
</script>
