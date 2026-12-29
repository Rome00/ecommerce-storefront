<template>
  <div class="flex min-h-screen flex-col">
    <SiteHeader />
    <SiteBreadcrumb />
    <main class="wrap min-w-0 flex-1 py-6"><slot /></main>
    <SiteFooter />
  </div>
</template>
