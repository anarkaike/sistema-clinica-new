<template>
  <component :is="isRate ? 'a-rate' : 'a-slider'" v-model:value="model" v-bind="compProps" />
</template>

<script setup>
import { computed } from 'vue'
import { useAttrs } from 'vue'
const attrs = useAttrs()
const props = defineProps({
  type: { type: String, default: 'rate' }, // 'rate' | 'slider'
  value: { type: [Number, Array], default: 0 },
  count: { type: Number, default: 5 },
  allowHalf: { type: Boolean, default: false },
  min: { type: Number, default: 0 },
  max: { type: Number, default: 100 },
  step: { type: Number, default: 1 },
  range: { type: Boolean, default: false },
  marks: { type: Object, default: () => ({}) },
  tooltips: { type: Array, default: () => [] },
})
const emit = defineEmits(['update:value','change'])
const isRate = computed(() => props.type === 'rate')
const model = computed({
  get(){ return props.value },
  set(v){ emit('update:value', v); emit('change', v) }
})
const compProps = computed(() => {
  if (isRate.value) return { count: props.count, allowHalf: props.allowHalf, tooltips: props.tooltips, ...attrs }
  return { min: props.min, max: props.max, step: props.step, range: props.range, marks: props.marks, ...attrs }
})
</script>
