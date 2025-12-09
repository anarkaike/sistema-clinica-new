<template>
  <component :is="compName" v-model:value="model" v-bind="compProps">
    <template v-if="type==='select' && options && options.length">
      <a-select-option v-for="opt in options" :key="opt.value" :value="opt.value">{{ opt.label }}</a-select-option>
    </template>
  </component>
</template>

<script setup>
import { computed } from 'vue'
import { useAttrs } from 'vue'
const attrs = useAttrs()
const props = defineProps({
  type: { type: String, default: 'select' },
  value: { type: [String, Number, Array, Object], default: null },
  options: { type: Array, default: () => [] },
  treeData: { type: Array, default: () => [] },
  cascaderOptions: { type: Array, default: () => [] },
  allowClear: { type: Boolean, default: true },
  showSearch: { type: Boolean, default: true },
  placeholder: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
  mode: { type: String, default: undefined },
  minWidth: { type: [String, Number], default: '240px' },
})
const emit = defineEmits(['update:value','change'])
const model = computed({
  get(){ return props.value },
  set(v){ emit('update:value', v); emit('change', v) }
})
const compName = computed(() => ({ select:'a-select', tree:'a-tree-select', cascader:'a-cascader' }[props.type] || 'a-select'))
const compProps = computed(() => {
  const mw = typeof props.minWidth === 'number' ? props.minWidth + 'px' : props.minWidth
  const style = attrs.style ? attrs.style : { minWidth: mw }
  const base = { allowClear: props.allowClear, showSearch: props.showSearch, placeholder: props.placeholder, disabled: props.disabled, mode: props.mode, style }
  if (props.type === 'select') return { ...base, ...attrs }
  if (props.type === 'tree') return { ...base, treeData: props.treeData, ...attrs }
  if (props.type === 'cascader') return { allowClear: props.allowClear, options: props.cascaderOptions, placeholder: props.placeholder, disabled: props.disabled, style, ...attrs }
  return { ...base, ...attrs }
})
</script>
