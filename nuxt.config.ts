// https://nuxt.com/docs/api/nuxt-config
export default defineNuxtConfig({
  modules: ['@nuxtjs/tailwindcss','@nuxtjs/i18n'],
  devtools: { enabled: false },
  components: true,
  typescript: { strict: true },
  css: ['~/assets/css/tailwind.css'],
  i18n: {
  locales: [
    { code: 'en', iso: 'en', name: 'English', file: 'en.json' },
    { code: 'es', iso: 'es', name: 'Español', file: 'es.json' }
  ],
  defaultLocale: 'en',
  strategy: 'prefix_except_default',
  lazy: true,
  langDir: 'locales',
  detectBrowserLanguage: { useCookie: true, cookieKey: 'i18n_redirected', redirectOn: 'root' }
},
app: {
    head: {
      title: 'Tredly User Journey Flowchart',
      meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }]
    }
  }
})
