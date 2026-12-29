<template>
  <div class="grid gap-4 sm:grid-cols-2">
    <UiInput
      v-for="field in fields"
      :key="field.label"
      :label="field.label"
      :type="field.type || 'text'"
      :class="{ 'sm:col-span-2': field.wide }"
    />
  </div>
</template>
<script setup lang="ts">
const fields = [
  { label: 'First name' },
  { label: 'Last name' },
  { label: 'Company name (optional)', wide: true },
  { label: 'Address', wide: true },
  { label: 'Country' },
  { label: 'Region / State' },
  { label: 'City' },
  { label: 'ZIP code' },
  { label: 'Email', type: 'email' },
  { label: 'Phone', type: 'tel' },
]
</script>
