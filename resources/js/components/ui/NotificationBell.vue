<template>
  <button class="p-2 rounded hover:bg-neutral-100 relative">
    <Icon name="Bell" class="w-5 h-5 text-neutral-700 dark:text-white" />
    <span v-if="count>0" class="absolute -top-0.5 -right-0.5 h-4 min-w-4 px-1 rounded-full bg-violet-500 text-white text-[10px] flex items-center justify-center">{{ count }}</span>
  </button>
</template>

<script setup>
import Icon from './Icon.vue'
defineProps({ count: { type: Number, default: 0 } })
</script>
