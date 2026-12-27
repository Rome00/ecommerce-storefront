<script setup lang="ts">
defineOptions({ inheritAttrs: false })
defineProps<{ label: string }>()
</script>
<template>
  <label class="grid gap-2">{{ label }}<input class="field" v-bind="$attrs" /></label>
</template>
