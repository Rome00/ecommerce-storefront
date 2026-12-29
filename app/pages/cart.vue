<template>
  <div class="my-5 grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(300px,1fr)] md:my-10">
    <ShopLineItems :items="cartItems" />
    <div class="space-y-6">
      <ShopSummary title="Cart totals"
        ><UiButton class="w-full" to="/checkout">Proceed to checkout</UiButton></ShopSummary
      >
      <section class="panel space-y-4">
        <h2 class="text-lg">Coupon code</h2>
        <input aria-label="Coupon code" class="field" placeholder="Enter code" /><UiButton disabled
          >Apply coupon</UiButton
        >
      </section>
    </div>
  </div>
</template>
<script setup lang="ts">
import { cartItems } from '~/data/preview'
useHead({ title: 'Shopping cart' })
</script>
