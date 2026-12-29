<template>
  <div class="my-6 grid items-start gap-8 lg:grid-cols-[2fr_1fr]">
    <section class="space-y-7">
      <h1 class="text-xl">Billing information</h1>
      <ShopAddressFields />
      <label class="flex items-center gap-2"
        ><input v-model="shipping" type="checkbox" class="size-4 accent-action" />Ship to a
        different address</label
      >
      <ShopAddressFields v-if="shipping" />
      <section class="rounded border border-line">
        <h2 class="border-b border-line px-5 py-4 text-lg">Payment options</h2>
        <div class="grid grid-cols-2 divide-x divide-line py-5">
          <label
            v-for="option in options"
            :key="option.label"
            class="flex cursor-pointer flex-col items-center gap-3"
          >
            <component :is="option.icon" class="size-8 text-action" />{{ option.label }}
            <input
              type="radio"
              name="payment"
              :checked="option.label === 'Card'"
              class="accent-action"
            />
          </label>
        </div>
      </section>
      <label class="grid gap-3"
        >Order notes (optional)<textarea
          class="field"
          rows="4"
          placeholder="Delivery instructions"
        />
      </label>
    </section>
    <ShopSummary><UiButton class="w-full" disabled>Place order</UiButton></ShopSummary>
  </div>
</template>
<script setup lang="ts">
import { BanknotesIcon, CreditCardIcon } from '@heroicons/vue/24/outline'
useHead({ title: 'Checkout' })
const shipping = ref(false)
const options = [
  { label: 'Cash on delivery', icon: BanknotesIcon },
  { label: 'Card', icon: CreditCardIcon },
]
</script>
