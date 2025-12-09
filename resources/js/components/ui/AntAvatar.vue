<template>
  <a-avatar :size="size" :shape="shape" :src="src" :gap="gap" v-bind="attrs" :style="styleObj">
    <template v-if="text && !src">{{ text }}</template>
    <slot v-else />
  </a-avatar>
</template>

<script setup>
import { useAttrs, computed } from 'vue'
const attrs = useAttrs()
const props = defineProps({
  size: { type: [String, Number], default: 'default' },
  shape: { type: String, default: 'circle' },
  src: { type: String, default: '' },
  text: { type: String, default: '' },
  gap: { type: Number, default: 4 },
  minWidth: { type: [String, Number], default: undefined },
})
const styleObj = computed(() => {
  if (attrs.style) return attrs.style
  if (props.minWidth !== undefined) {
    const mw = typeof props.minWidth === 'number' ? props.minWidth + 'px' : props.minWidth
    return { minWidth: mw }
  }
  return undefined
})
</script>
