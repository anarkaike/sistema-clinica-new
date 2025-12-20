<template>
  <div class="flex flex-col items-center justify-center text-center py-16 px-4">
    <div class="w-20 h-20 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center mb-6">
      <Icon :name="icon" class="w-10 h-10 text-neutral-400 dark:text-neutral-500" />
    </div>
    <h3 class="text-xl font-semibold text-neutral-700 dark:text-neutral-300 mb-2">{{ title }}</h3>
    <p v-if="description" class="text-sm text-neutral-500 dark:text-neutral-400 max-w-md leading-relaxed mb-6">{{ description }}</p>
    <div v-if="$slots.actions" class="mt-2"><slot name="actions" /></div>
  </div>
</template>

<script setup>
import Icon from './Icon.vue'
defineProps({ title: { type: String, required: true }, description: { type: String, default: '' }, icon: { type: String, default: 'Smile' } })
</script>

