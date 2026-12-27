<template>
  <footer class="mt-12 bg-ink py-12 text-gray-400">
    <div class="wrap grid gap-8 sm:grid-cols-3">
      <div>
        <SiteLogo />
        <p class="mt-4">Customer support</p>
        <p class="text-lg text-white">+1 (202) 555-0142</p>
      </div>
      <div class="grid gap-2">
        <strong class="uppercase text-white">Shop</strong
        ><NuxtLink to="/products">All products</NuxtLink
        ><NuxtLink to="/cart">Shopping cart</NuxtLink><NuxtLink to="/account">My account</NuxtLink>
      </div>
      <div class="grid gap-2">
        <strong class="uppercase text-white">Quick links</strong
        ><NuxtLink to="/about">About us</NuxtLink><NuxtLink to="/support">Customer support</NuxtLink
        ><NuxtLink to="/blog">Latest news</NuxtLink>
      </div>
    </div>
  </footer>
</template>
