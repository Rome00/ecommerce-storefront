<template>
  <section class="space-y-5">
    <h1>Shop</h1>
    <div class="flex flex-wrap items-center justify-between gap-4">
      <form class="relative w-full max-w-md" @submit.prevent="search">
        <input
          v-model="term"
          type="search"
          class="field pr-12"
          aria-label="Search catalog"
          placeholder="Search for anything..."
          maxlength="255"
        />
        <button class="absolute inset-y-0 right-0 cursor-pointer px-4" aria-label="Search">
          <MagnifyingGlassIcon class="size-5" />
        </button>
      </form>
      <label class="flex items-center gap-3 whitespace-nowrap"
        >Sort by:
        <select class="field" :value="sort" @change="changeSort">
          <option v-for="option in sorts" :key="option.value" :value="option.value">
            {{ option.label }}
          </option>
        </select></label
      >
    </div>
    <div
      class="flex flex-wrap items-center justify-between gap-2 rounded bg-mist px-5 py-3 text-muted"
    >
      <NuxtLink v-if="keyword" :to="link('', sort)" class="wrap-anywhere text-ink"
        >Search: {{ keyword }} ×</NuxtLink
      >
      <span v-else>All products</span>
      <span v-if="status === 'success' && result"
        ><strong class="text-ink">{{ result.meta.total.toLocaleString('en-US') }}</strong> results
        found</span
      >
    </div>
    <p v-if="status === 'pending'" role="status">Loading products…</p>
    <div v-else-if="error" role="alert" class="panel">
      Could not load products.
      <button class="cursor-pointer text-brand underline" @click="refresh()">Try again</button>
    </div>
    <template v-else-if="result">
      <ShopProductGrid v-if="result.data.length" :items="result.data.map(catalogCard)" />
      <div v-else class="panel">
        No products found.
        <NuxtLink class="text-brand underline" to="/products">View all products</NuxtLink>
      </div>
      <nav
        v-if="result.meta.last_page > 1 || page > 1"
        aria-label="Product pages"
        class="flex items-center justify-center gap-5 py-4"
      >
        <NuxtLink
          v-if="page > 1"
          :to="link(keyword, sort, Math.min(page - 1, result.meta.last_page))"
          class="text-brand"
          >← Previous</NuxtLink
        >
        <span v-if="page <= result.meta.last_page"
          >Page {{ page }} of {{ result.meta.last_page }}</span
        >
        <NuxtLink
          v-if="page < result.meta.last_page"
          :to="link(keyword, sort, page + 1)"
          class="text-brand"
          >Next →</NuxtLink
        >
      </nav>
    </template>
  </section>
</template>
<script setup lang="ts">
import { MagnifyingGlassIcon } from '@heroicons/vue/24/outline'
import type { ProductPage } from '~/interfaces/Product'
const api = useApi()
const route = useRoute()
const sorts = [
  { value: 'updated_at:desc', label: 'Recently updated' },
  { value: 'price:asc', label: 'Price: low to high' },
  { value: 'price:desc', label: 'Price: high to low' },
  { value: 'title:asc', label: 'Name: A–Z' },
]
const sort = computed(
  () => sorts.find((s) => s.value === route.query.sort)?.value ?? sorts[0]!.value,
)
const keyword = computed(() =>
  String(route.query.search || route.query.brand || route.query.category || '')
    .trim()
    .slice(0, 255),
)
const term = ref(keyword.value)
watch(keyword, (v) => (term.value = v))
const page = computed(() => {
  const n = Number(route.query.page)
  return Number.isSafeInteger(n) && n > 0 ? n : 1
})
function link(search: string, sort: string, page = 1) {
  return {
    path: '/products',
    query: {
      search: search || undefined,
      sort: sort === sorts[0]!.value ? undefined : sort,
      page: page > 1 ? page : undefined,
    },
  }
}
function search() {
  return navigateTo(link(term.value.trim(), sort.value))
}
function changeSort(event: Event) {
  return navigateTo(link(keyword.value, (event.target as HTMLSelectElement).value))
}
const params = computed(() => {
  const [sort_by, sort_direction] = sort.value.split(':')
  return {
    search: keyword.value || undefined,
    page: page.value,
    sort_by,
    sort_direction,
    per_page: 20,
  }
})
const {
  data: result,
  status,
  error,
  refresh,
} = await useAsyncData(
  () => 'catalog:' + JSON.stringify(params.value),
  (_app, { signal }) =>
    api.get<ProductPage>(API_PATHS.PRODUCTS.LIST, { params: params.value, signal }),
)
useHead({ title: computed(() => (keyword.value ? 'Shop · ' + keyword.value : 'Shop')) })
</script>
