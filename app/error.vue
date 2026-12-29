<template>
  <main class="grid min-h-screen place-content-center gap-6 text-center">
    <p class="text-7xl font-bold text-brand">{{ error.statusCode }}</p>
    <h1>{{ error.statusCode === 404 ? 'Page not found' : 'Something went wrong' }}</h1>
    <button class="cta" @click="clearError({ redirect: '/' })">Back to home</button>
  </main>
</template>
<script setup lang="ts">
import type { NuxtError } from '#app'
defineProps<{ error: NuxtError }>()
</script>
