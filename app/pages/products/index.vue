<template>
  <div class="grid gap-8 md:grid-cols-[200px_1fr]">
    <aside>
      <h2 class="mb-4 text-base uppercase">Category</h2>
      <div class="flex flex-wrap gap-4 md:flex-col">
        <NuxtLink to="/products">All products</NuxtLink>
        <NuxtLink
          v-for="item in categories"
          :key="item"
          :to="{ query: { category: item } }"
          :class="{ 'text-brand font-bold': route.query.category === item }"
          >{{ item }}</NuxtLink
        >
      </div>
    </aside>
    <section>
      <h1 class="mb-6">Shop<span v-if="route.query.brand"> · {{ route.query.brand }}</span></h1>
      <ShopProductGrid
        :items="
          products.filter(
            (p) =>
              (!route.query.category || route.query.category === p.category) &&
              (!route.query.brand || route.query.brand === p.brand),
          )
        "
      />
    </section>
  </div>
</template>
<script setup lang="ts">
import { categories, products } from '~/data/catalog'
const route = useRoute()
useHead({ title: 'Shop' })
</script>
