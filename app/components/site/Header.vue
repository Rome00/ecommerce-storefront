<template>
  <header class="border-b border-line">
    <div class="bg-ink text-white">
      <div class="wrap flex min-h-14 items-center justify-between gap-2 md:min-h-20">
        <div class="text-lg font-semibold md:text-2xl">
          <span class="inline-block -rotate-3 bg-sun px-2 py-1 text-ink">Black</span> Friday
        </div>
        <div class="hidden items-center gap-2 sm:flex">
          Up to <strong class="text-4xl text-sun">59%</strong> OFF
        </div>
        <UiButton to="/products" class="!bg-sun !text-ink">Shop now</UiButton>
      </div>
    </div>
    <div class="bg-brand text-white">
      <div class="hidden border-b border-white/20 md:block">
        <div class="wrap flex h-13 items-center justify-between">
          <span>Welcome to Dealport online store.</span><span>English　 |　 USD</span>
        </div>
      </div>
      <div class="wrap flex flex-wrap items-center justify-between gap-4 py-5 lg:gap-12">
        <SiteLogo />
        <form
          action="/products"
          class="relative order-last w-full md:order-none md:max-w-xl md:flex-1"
        >
          <input
            type="search"
            name="search"
            maxlength="255"
            aria-label="Search products"
            placeholder="Search for anything..."
            class="field h-12 pr-12 pl-5"
          />
          <button aria-label="Search" class="absolute top-3 right-4 cursor-pointer text-ink">
            <MagnifyingGlassIcon class="size-6" />
          </button>
        </form>
        <nav class="flex gap-4 md:gap-6" aria-label="Shopping">
          <NuxtLink to="/cart" aria-label="Shopping cart"
            ><ShoppingCartIcon class="size-7"
          /></NuxtLink>
          <NuxtLink to="/wishlist" aria-label="Wishlist"><HeartIcon class="size-7" /></NuxtLink>
          <NuxtLink to="/account" aria-label="My account"><UserIcon class="size-7" /></NuxtLink>
        </nav>
      </div>
    </div>
    <nav
      aria-label="Main"
      class="wrap flex items-center gap-5 py-4 font-medium whitespace-nowrap text-muted [&_a]:flex [&_a]:items-center [&_a]:gap-2 [&_a:hover]:text-brand [&_svg]:size-5"
    >
      <SiteCategoryDropdown />
      <div class="flex min-w-0 items-center gap-5 overflow-x-auto">
        <NuxtLink to="/track-order"><MapPinIcon />Track Order</NuxtLink>
        <NuxtLink to="/compare"><ArrowsRightLeftIcon />Compare</NuxtLink>
        <NuxtLink to="/support"><ChatBubbleLeftRightIcon />Customer Support</NuxtLink>
        <NuxtLink to="/faq">FAQs</NuxtLink>
      </div>
      <span class="ml-auto hidden items-center gap-2 text-lg text-ink lg:flex"
        ><PhoneIcon />+1 (202) 555-0142</span
      >
    </nav>
  </header>
</template>
<script setup lang="ts">
import {
  ShoppingCartIcon,
  HeartIcon,
  UserIcon,
  MagnifyingGlassIcon,
  MapPinIcon,
  ArrowsRightLeftIcon,
  ChatBubbleLeftRightIcon,
  PhoneIcon,
} from '@heroicons/vue/24/outline'
</script>
