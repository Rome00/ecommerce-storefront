<template>
  <div class="grid place-items-center overflow-hidden">
    <img
      v-if="src && failed !== src"
      :src="src"
      :alt="alt"
      :loading="lazy ? 'lazy' : 'eager'"
      class="size-full min-h-0 object-contain"
      @error="failed = src"
    />
    <div
      v-else
      class="grid size-full place-content-center justify-items-center gap-2 rounded bg-mist text-xs text-muted"
    >
      <PhotoIcon class="size-10" />No image available
    </div>
  </div>
</template>
<script setup lang="ts">
import { PhotoIcon } from '@heroicons/vue/24/outline'
defineProps<{ src: string | null; alt: string; lazy?: boolean }>()
const failed = ref<string | null>(null)
</script>
