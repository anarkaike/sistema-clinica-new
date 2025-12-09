<template>
  <component :is="isSwitch ? 'a-switch' : 'a-checkbox'"
    v-model:checked="model"
    v-bind="compAttrs"
  >
    <template v-if="!isSwitch && label" #default>{{ label }}</template>
  </component>
</template>

<script setup>
import { computed } from 'vue'
import { useAttrs } from 'vue'
const attrs = useAttrs()
const props = defineProps({
  type: { type: String, default: 'checkbox' },
  value: { type: Boolean, default: false },
  label: { type: String, default: '' },
})
const emit = defineEmits(['update:value','change'])
const isSwitch = computed(() => props.type === 'switch')
const model = computed({
  get(){ return props.value },
  set(v){ emit('update:value', v); emit('change', v) }
})
const compAttrs = computed(() => {
  const { type: _t, value: _v, label: _l, ...rest } = props
  return { ...rest, ...attrs }
})
</script>
