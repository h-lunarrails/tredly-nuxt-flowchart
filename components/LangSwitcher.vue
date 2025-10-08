<template>
  <div class="inline-flex items-center gap-2">
    <label class="text-sm text-gray-600">{{ $t('cta.lang') }}</label>
    <select class="border rounded-md px-2 py-1" :value="locale" @change="onChange">
      <option v-for="l in locales" :key="l.code" :value="l.code">{{ l.name }}</option>
    </select>
  </div>
</template>

<script setup lang="ts">
const { locale, locales, setLocale } = useI18n()
function onChange(e: Event) {
  const target = e.target as HTMLSelectElement
  setLocale(target.value)
}
</script>
