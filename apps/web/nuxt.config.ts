export default defineNuxtConfig({
  devtools: { enabled: false },
  css: [],
  runtimeConfig: {
    public: {
      apiBase: process.env.NUXT_PUBLIC_API_BASE || 'http://localhost:3000',
    },
  },
  compatibilityDate: '2025-01-01',
});
