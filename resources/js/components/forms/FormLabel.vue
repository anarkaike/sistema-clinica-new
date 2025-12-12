<template>
  <label :for="forId" :class="classes">{{ text }}</label>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({
  forId: { type: String, default: '' },
  text: { type: String, default: '' },
  theme: { type: String, default: 'light' }
})
const classes = computed(() => [
  'text-xs pl-2',
  props.theme === 'dark' ? 'text-white/70' : 'text-neutral-600'
])
</script>
