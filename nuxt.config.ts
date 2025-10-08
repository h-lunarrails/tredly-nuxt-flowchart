// https://nuxt.com/docs/api/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxtjs/tailwindcss'],
  devtools: { enabled: false },
  components: true,
  typescript: { strict: true },
  css: ['~/assets/css/tailwind.css'],
  app: {
    head: {
      title: 'Tredly User Journey Flowchart',
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }]
    }
  }
})
