<script setup lang="ts">
defineProps<{ title: string; fields: string[]; action: string }>()
</script>
<template>
  <section class="panel mx-auto my-8 max-w-md space-y-5 shadow-lg">
    <h1 class="text-2xl">{{ title }}</h1>
    <UiInput
      v-for="field in fields"
      :key="field"
      :label="field"
      :type="field.includes('Password') ? 'password' : field === 'Email' ? 'email' : 'text'"
    />
    <UiButton class="w-full" disabled>{{ action }}</UiButton>
    <div class="flex flex-wrap justify-between gap-2 text-brand"><slot /></div>
  </section>
</template>
