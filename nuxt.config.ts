const { API_BASE_URL, API_KEY } = process.env
export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  typescript: {
    shim: false,
  },
  modules: ["@nuxtjs/tailwindcss", "@nuxt/eslint"],
  runtimeConfig: {
    apiKey: API_KEY,
    public: {
      apiUrl: API_BASE_URL,
    },
  },
})
