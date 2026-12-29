<template>
  <TransitionGroup
    name="toast"
    tag="div"
    class="pointer-events-none fixed inset-x-4 top-5 z-[80] ml-auto flex max-w-sm flex-col gap-3"
  >
    <div
      v-for="item in toast.items"
      :key="item.id"
      class="pointer-events-auto relative flex items-center gap-3 overflow-hidden rounded-md border border-line bg-white p-3 shadow-xl"
      :class="styles[item.type].color"
    >
      <span class="grid size-9 shrink-0 place-items-center rounded-full bg-current/10">
        <component :is="styles[item.type].icon" class="size-6" aria-hidden="true" />
      </span>
      <p
        :role="item.type === 'error' ? 'alert' : 'status'"
        class="min-w-0 flex-1 text-sm font-medium wrap-anywhere text-ink"
      >
        <span class="sr-only">{{ item.type }}. </span>{{ item.message }}
      </p>
      <button
        type="button"
        aria-label="Dismiss notification"
        class="cursor-pointer rounded p-2 text-muted hover:bg-mist hover:text-ink"
        @click="toast.dismiss(item.id)"
      >
        <XMarkIcon class="size-5" aria-hidden="true" />
      </button>
      <span
        aria-hidden="true"
        class="progress absolute inset-x-0 bottom-0 h-0.5 origin-left bg-current"
        :style="{ animationDuration: item.duration + 'ms' }"
      />
    </div>
  </TransitionGroup>
</template>

<script setup lang="ts">
import {
  CheckCircleIcon,
  ExclamationCircleIcon,
  ExclamationTriangleIcon,
  InformationCircleIcon,
  XMarkIcon,
} from '@heroicons/vue/24/outline'
import { useToastStore } from '@/stores/toast'

const toast = useToastStore()
const styles = {
  success: { icon: CheckCircleIcon, color: 'text-emerald-700' },
  error: { icon: ExclamationCircleIcon, color: 'text-red-700' },
  warning: { icon: ExclamationTriangleIcon, color: 'text-amber-600' },
  info: { icon: InformationCircleIcon, color: 'text-brand' },
}
</script>

<style scoped>
@media (prefers-reduced-motion: no-preference) {
  .toast-enter-active,
  .toast-leave-active,
  .toast-move {
    transition:
      opacity 180ms ease,
      transform 180ms ease;
  }
  .toast-enter-from,
  .toast-leave-to {
    opacity: 0;
    transform: translateX(1.5rem);
  }
  .progress {
    animation: countdown linear forwards;
  }
}
@keyframes countdown {
  to {
    transform: scaleX(0);
  }
}
</style>
