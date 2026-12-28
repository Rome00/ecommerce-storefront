<template>
  <div class="grid items-start gap-6 lg:grid-cols-[2fr_1fr]">
    <section class="panel">
      <h1>Billing information</h1>
      <div class="mt-6 grid gap-4 sm:grid-cols-2">
        <UiInput
          v-for="label in [
            'First name',
            'Last name',
            'Address',
            'City',
            'Country',
            'ZIP code',
            'Email',
            'Phone',
          ]"
          :key="label"
          :label="label"
        />
      </div>
    </section>
    <ShopSummary><UiButton disabled>Place order</UiButton></ShopSummary>
  </div>
</template>
<script setup lang="ts">
useHead({ title: 'Checkout' })
</script>
