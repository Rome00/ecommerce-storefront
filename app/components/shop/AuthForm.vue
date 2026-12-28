<template>
  <form class="panel mx-auto my-8 max-w-md space-y-5 shadow-lg" @submit.prevent="handleSubmit">
    <h1 class="text-2xl">{{ title }}</h1>

    <UiInput
      v-for="field in fields"
      :key="field"
      v-model="formValues[fieldName(field)]"
      :name="fieldName(field)"
      :label="field"
      :type="field.includes('Password') ? 'password' : field === 'Email' ? 'email' : 'text'"
    />

    <UiButton :disabled="pending" type="submit" class="w-full">
      {{ action }}
    </UiButton>

    <div class="flex flex-wrap justify-between gap-2 text-brand">
      <slot />
    </div>
  </form>
</template>

<script setup lang="ts">
import { ref, watchEffect } from 'vue'

const props = defineProps<{
  title: string
  fields: string[]
  action: string
  pending?: boolean
}>()

const emit = defineEmits<{
  submit: [values: Record<string, string>]
}>()

function fieldName(label: string) {
  if (label === 'Confirm Password') return 'password_confirmation'
  return label.toLowerCase().replaceAll(' ', '_')
}

const formValues = ref<Record<string, string>>({})

watchEffect(() => {
  for (const field of props.fields) {
    formValues.value[fieldName(field)] ??= ''
  }
})

function handleSubmit() {
  emit('submit', { ...formValues.value })
}
</script>
