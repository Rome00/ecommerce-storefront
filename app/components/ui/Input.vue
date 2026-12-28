<template>
  <label class="grid gap-2"
    >{{ label }}<input v-model="model" class="field" v-bind="$attrs"
  /></label>
</template>
<script setup lang="ts">
const model = defineModel<string>()
defineOptions({ inheritAttrs: false })
defineProps<{ label: string }>()
</script>
