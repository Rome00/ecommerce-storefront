<template>
  <form class="panel mx-auto my-8 max-w-md space-y-5 shadow-lg" @submit.prevent="handleSubmit">
    <h1 class="text-2xl">{{ title }}</h1>

    <div v-for="field in fields" :key="field" class="space-y-1">
      <UiInput
        v-model="formValues[fieldName(field)]"
        :name="fieldName(field)"
        :label="field"
        :autocomplete="autocomplete(field)"
        :aria-invalid="!!errors?.[fieldName(field)]"
        :aria-describedby="errors?.[fieldName(field)] ? fieldName(field) + '-error' : undefined"
        :type="field.includes('Password') ? 'password' : field === 'Email' ? 'email' : 'text'"
        required
      />
      <p
        v-if="errors?.[fieldName(field)]"
        :id="fieldName(field) + '-error'"
        role="alert"
        class="text-sm text-red-700"
      >
        {{ errors[fieldName(field)]?.[0] }}
      </p>
    </div>
    <slot name="before-submit" />
    <p v-if="message" role="alert" class="text-sm text-red-700">{{ message }}</p>

    <UiButton :disabled="pending" type="submit" class="w-full">
      {{ pending ? 'Please wait…' : action }}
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
  errors?: Record<string, string[]>
  message?: string
}>()

const emit = defineEmits<{
  submit: [values: Record<string, string>]
}>()

function autocomplete(label: string) {
  if (label.includes('Password'))
    return props.fields.includes('Confirm Password') ? 'new-password' : 'current-password'
  if (label === 'Email') return 'email'
  if (label === 'Name') return 'name'
}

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
  if (props.pending) return
  emit('submit', { ...formValues.value })
}
</script>
