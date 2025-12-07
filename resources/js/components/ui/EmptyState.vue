<template>
  <div class="flex flex-col items-center justify-center text-center py-8">
    <div class="w-14 h-14 rounded-full bg-neutral-100 flex items-center justify-center mb-3">
      <Icon :name="icon" class="w-7 h-7 text-neutral-500" />
    </div>
    <div class="text-sm font-medium">{{ title }}</div>
    <div v-if="description" class="text-xs text-neutral-500">{{ description }}</div>
    <div v-if="$slots.actions" class="mt-3"><slot name="actions" /></div>
  </div>
</template>

<script setup>
import Icon from './Icon.vue'
defineProps({ title: { type: String, required: true }, description: { type: String, default: '' }, icon: { type: String, default: 'Smile' } })
</script>

