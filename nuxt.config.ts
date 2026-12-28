import tailwindcss from '@tailwindcss/vite'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devServer: { port: 3001 },
  modules: ['@pinia/nuxt'],
  css: ['~/assets/css/main.css'],
  vite: { plugins: [tailwindcss()] },
  app: { head: { htmlAttrs: { lang: 'en' }, titleTemplate: '%s · Dealport' } },
  runtimeConfig: {
    public: {
      apiEndpoint: 'http://localhost:8000/api/store',
    },
  },
})
