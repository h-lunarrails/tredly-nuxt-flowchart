<template>
  <div :class="['relative', className]">
    <div class="bg-white rounded-2xl shadow-lg border border-gray-200/60 p-6 hover:shadow-xl transition-all duration-300 h-full flex flex-col">
      <!-- Number Badge -->
      <div class="absolute -top-3 -left-3 w-9 h-9 bg-gradient-to-br from-gray-800 to-gray-900 text-white rounded-full flex items-center justify-center shadow-lg z-10 ring-4 ring-white">
        <span>{{ number }}</span>
      </div>

      <!-- Icon -->
      <div :class="[iconColor, 'text-white p-4 rounded-xl shrink-0 shadow-md mb-4 w-fit']">
        <slot name="icon" />
      </div>

      <!-- Content -->
      <div class="flex-1 mb-4">
        <h3 class="mb-2">{{ title }}</h3>
        <p class="text-muted-foreground leading-relaxed">{{ description }}</p>

        <!-- Details -->
        <div v-if="details && details.length > 0" class="mt-4 space-y-2">
          <div v-for="(detail, index) in details" :key="index" class="flex items-start gap-2.5">
            <div class="w-1.5 h-1.5 rounded-full bg-gray-400 mt-2 shrink-0" />
            <p class="text-gray-600 leading-relaxed">{{ detail }}</p>
          </div>
        </div>
      </div>

      <!-- Benefit Badge -->
      <div v-if="benefit" class="bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 border border-blue-200/60 w-fit px-3 py-1 rounded-md">
        ✨ {{ benefit }}
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
interface Props {
  number: string;
  title: string;
  description: string;
  iconColor: string;
  benefit?: string;
  details?: string[];
  className?: string;
}

withDefaults(defineProps<Props>(), {
  className: '',
  benefit: undefined,
  details: undefined
});
</script>