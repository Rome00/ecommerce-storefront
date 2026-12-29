<template>
  <section class="mx-auto my-16 max-w-xl space-y-6 text-center">
    <CheckCircleIcon class="mx-auto size-20 text-green-600" />
    <h1>Thank you for your order!</h1>
    <p class="text-muted">
      You can follow the delivery and review your purchase in your order history.
    </p>
    <div class="flex flex-wrap items-center justify-center gap-4">
      <NuxtLink
        class="border-2 border-orange-200 px-5 py-3 font-semibold text-orange-700 uppercase"
        to="/account"
        >Go to dashboard</NuxtLink
      >
      <UiButton to="/account/orders">View orders</UiButton>
    </div>
  </section>
</template>
<script setup lang="ts">
import { CheckCircleIcon } from '@heroicons/vue/24/outline'
useHead({ title: 'Order confirmation' })
</script>
