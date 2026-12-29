import { defineStore } from 'pinia'
import { onScopeDispose, ref } from 'vue'
import type { Toast, ToastType } from '@/interfaces/Toast'

export const useToastStore = defineStore('toast', () => {
  const items = ref<Toast[]>([])
  const timers = new Map<number, ReturnType<typeof setTimeout>>()
  let nextId = 0

  function dismiss(id: number) {
    clearTimeout(timers.get(id))
    timers.delete(id)
    items.value = items.value.filter((item) => item.id !== id)
  }

  function show(type: ToastType, message: string) {
    if (import.meta.server) return
    const id = ++nextId
    const duration = type === 'error' || message.length > 70 ? 7000 : 4000
    items.value.push({ id, type, message, duration })
    timers.set(
      id,
      setTimeout(() => dismiss(id), duration),
    )
  }

  onScopeDispose(() => timers.forEach((timer) => clearTimeout(timer)))

  return {
    items,
    dismiss,
    success: (message: string) => show('success', message),
    error: (message: string) => show('error', message),
    warning: (message: string) => show('warning', message),
    info: (message: string) => show('info', message),
  }
})
