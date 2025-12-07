<template>
  <div :class="wrapClass">
    <div v-for="(it, i) in items" :key="i" class="px-3 h-8 rounded-full bg-neutral-100 text-sm flex items-center gap-2">
      <span :class="dotClass(it)" :style="dotStyle(it)"></span>
      <span>{{ it.label }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({ items: { type: Array, default: () => [] }, position: { type: String, default: 'bottom' } })
const wrapClass = computed(() => {
  if (props.position === 'left' || props.position === 'right') return 'flex flex-col gap-2'
  return 'flex flex-wrap items-center gap-2'
})
const dotClass = it => (typeof it.color === 'string' && it.color.startsWith('#')) ? 'w-2.5 h-2.5 rounded-full' : `w-2.5 h-2.5 rounded-full ${it.color || 'bg-neutral-400'}`
const dotStyle = it => (typeof it.color === 'string' && it.color.startsWith('#')) ? { backgroundColor: it.color } : {}
</script>

