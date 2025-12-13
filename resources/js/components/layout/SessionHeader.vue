<template>
  <div class="flex items-center justify-between mb-4" v-bind="$attrs">
    <div>
      <component :is="tag" :class="titleClass" v-html="title"></component>
      <div v-if="subtitle" class="text-neutral-500 text-sm" v-html="subtitle"></div>
    </div>
    <div class="flex items-center gap-2">
      <slot name="actions" />
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
const props = defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  type: { type: String, default: 'h2', validator: (v) => ['h1','h2','h3','h4','h5','h6'].includes(v) }
})
const tag = computed(() => props.type)
const titleClass = computed(() => {
  const size = props.type === 'h1' ? 'text-3xl' : props.type === 'h2' ? 'text-2xl' : props.type === 'h3' ? 'text-xl' : props.type === 'h4' ? 'text-lg' : props.type === 'h5' ? 'text-base' : 'text-sm'
  return [size, 'font-bold', '!mb-0', '!pb-0'].join(' ')
})
</script>
