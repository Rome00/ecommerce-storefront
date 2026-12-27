<script setup lang="ts">
import { ArrowRightIcon } from '@heroicons/vue/24/outline'
defineProps<{ to?: string }>()
</script>
<template>
  <NuxtLink v-if="to" :to="to" class="cta"><slot /><ArrowRightIcon class="size-5" /></NuxtLink>
  <button v-else type="button" class="cta disabled:opacity-60"><slot /></button>
</template>
