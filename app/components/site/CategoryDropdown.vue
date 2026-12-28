<template>
  <div ref="container" class="relative shrink-0" @keydown.esc="dismiss">
    <button
      ref="trigger"
      type="button"
      aria-controls="category-links"
      :aria-expanded="open"
      class="flex cursor-pointer items-center gap-2 rounded-xs px-5 py-3 transition-colors"
      :class="open ? 'bg-action text-white' : 'bg-mist text-ink hover:bg-line'"
      @click="open = !open"
    >
      All Categories
      <ChevronDownIcon
        aria-hidden="true"
        class="transition-transform"
        :class="{ 'rotate-180': open }"
      />
    </button>
    <div
      v-show="open"
      id="category-links"
      class="absolute top-full left-0 z-50 mt-3 max-h-[65dvh] max-w-[94vw] overflow-y-auto whitespace-normal lg:overflow-visible lg:max-h-none"
      :class="expanded ? 'w-[min(1120px,94vw)]' : 'w-60'"
    >
      <div class="items-start lg:grid lg:grid-cols-[240px_1fr]">
        <ul class="rounded border border-line bg-white py-2 shadow-xl">
          <li
            v-for="category in categories"
            :key="category"
            @mouseenter="windowHasHover() && (expanded = category === 'Smartphones')"
          >
            <button
              v-if="category === 'Smartphones'"
              type="button"
              class="flex w-full cursor-pointer items-center justify-between px-5 py-2.5 hover:bg-mist"
              :class="{ 'bg-mist text-ink': expanded }"
              :aria-expanded="expanded"
              aria-controls="phone-panel"
              @click="expanded = !expanded || windowHasHover()"
            >
              {{ category }}
              <ChevronRightIcon
                class="transition-transform"
                :class="{ 'max-lg:rotate-90': expanded }"
              />
            </button>
            <NuxtLink
              v-else
              :to="{ path: '/products', query: { category } }"
              class="px-5 py-2.5 hover:bg-mist"
              @click="open = false"
              >{{ category }}</NuxtLink
            >
          </li>
          <li class="mt-1 border-t border-line pt-1">
            <NuxtLink
              to="/products"
              class="px-5 py-2.5 text-brand hover:bg-mist"
              @click="open = false"
              >All products</NuxtLink
            >
          </li>
        </ul>
        <div v-show="expanded" id="phone-panel" class="lg:pl-3">
          <div
            class="grid gap-5 rounded border border-line bg-white p-5 shadow-xl sm:grid-cols-[1fr_2fr] lg:grid-cols-[1fr_2fr_1.8fr]"
          >
            <div>
              <NuxtLink
                v-for="brand in ['All', ...brands]"
                :key="brand"
                :to="{
                  path: '/products',
                  query: { category: 'Smartphones', brand: brand === 'All' ? undefined : brand },
                }"
                class="rounded-xs px-4 py-2.5 hover:bg-mist focus-visible:bg-mist"
                @click="open = false"
                >{{ brand }}</NuxtLink
              >
            </div>
            <div class="space-y-3">
              <h3 class="text-base font-semibold text-ink uppercase">Featured phones</h3>
              <NuxtLink
                v-for="phone in phones"
                :key="phone.slug"
                :to="phone.href"
                class="rounded border border-line p-3 hover:border-action"
                @click="open = false"
              >
                <img :src="phone.image" alt="" class="size-16 object-contain" />
                <span
                  >{{ phone.name
                  }}<strong class="mt-1 block text-brand">${{ phone.price }}</strong></span
                >
              </NuxtLink>
            </div>
            <div
              v-if="offer"
              class="flex flex-col items-center justify-center gap-3 rounded bg-[#f7e99e] p-5 text-center text-ink max-lg:sm:col-span-2"
            >
              <img :src="offer.image" alt="" class="size-28 object-contain" />
              <h3 class="text-2xl font-semibold">{{ offer.name }}</h3>
              <p>
                Starting price:
                <strong class="inline-block rounded-xs bg-white px-3 py-2"
                  >${{ offer.price }} USD</strong
                >
              </p>
              <UiButton :to="offer.href" class="mt-2 w-full" @click="open = false"
                >Shop now</UiButton
              >
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ChevronDownIcon, ChevronRightIcon } from '@heroicons/vue/24/outline'
import { categories, products } from '~/data/catalog'

const open = ref(false)
const expanded = ref(false)
const phones = products.filter((p) => p.category === 'Smartphones')
const brands = [...new Set(phones.map((p) => p.brand).filter(Boolean))]
const offer = phones[1]
watch(open, () => {
  expanded.value = false
})
const container = ref<HTMLElement>()
const trigger = ref<HTMLButtonElement>()
const route = useRoute()

function windowHasHover() {
  return window.matchMedia('(min-width: 1024px) and (hover: hover)').matches
}

function closeOutside(event: Event) {
  if (event.target instanceof Node && !container.value?.contains(event.target)) {
    open.value = false
  }
}

function dismiss() {
  if (!open.value) return
  open.value = false
  trigger.value?.focus()
}

onMounted(() => {
  document.addEventListener('pointerdown', closeOutside)
  document.addEventListener('focusin', closeOutside)
})
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', closeOutside)
  document.removeEventListener('focusin', closeOutside)
})
watch(
  () => route.fullPath,
  () => {
    open.value = false
  },
)
</script>
