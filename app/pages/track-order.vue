<template>
  <section class="my-12 max-w-4xl space-y-6">
    <h1>Track order</h1>
    <p class="max-w-2xl leading-6 text-muted">
      Enter the order ID from your confirmation email and the email address you used at checkout.
    </p>
    <div class="grid gap-5 sm:grid-cols-2">
      <UiInput label="Order ID" placeholder="Order ID" /><UiInput
        label="Billing email"
        placeholder="Email address"
        type="email"
      />
    </div>
    <p class="flex items-center gap-2 text-muted">
      <InformationCircleIcon class="size-5" />You can also find your order ID in your order history.
    </p>
    <div class="flex flex-wrap items-center gap-5">
      <UiButton disabled>Track order →</UiButton
      ><NuxtLink to="/track-order-details" class="text-brand">View sample tracking →</NuxtLink>
    </div>
  </section>
</template>
<script setup lang="ts">
import { InformationCircleIcon } from '@heroicons/vue/24/outline'
useHead({ title: 'Track order' })
</script>
