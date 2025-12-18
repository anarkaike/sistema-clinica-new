<template>
  <input v-if="type==='color'" type="color" v-model="model" :disabled="disabled" :style="inputStyle" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white" />
  <BackgroundPicker
    v-else-if="type==='background'"
    v-model:modelValue="model"
    v-bind="attrs"
    class="w-full"
  />
  <GradientPicker v-else-if="type==='gradient'" v-model:gradient="model" v-bind="attrs" :asPopover="true" />
  <component v-else-if="!isSelectWithIcon" :is="compName" v-model:value="model" v-bind="compProps" class="!rounded-xl">
    <template v-if="type==='textarea' && rows">
      <slot />
    </template>
    <template #prefix>
      <Icon v-if="iconLeft" :name="iconLeft" class="w-4 h-4 mr-2 text-white/70" />
      <slot name="prefix" />
    </template>
    <template #suffix>
      <slot name="suffix" />
      <Icon v-if="iconRight" :name="iconRight" class="w-4 h-4 ml-2 text-white/70" />
    </template>
  </component>
  <div v-else class="relative">
    <Icon v-if="iconLeft" :name="iconLeft" class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-white/70 pointer-events-none z-10" />
    <component :is="compName" v-model:value="model" v-bind="compProps" class="!rounded-xl has-prefix-icon" />
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useAttrs } from 'vue'
import Icon from '@components/ui/Icon.vue'
import GradientPicker from '@components/ThemeBuilder/components/LibGradientPicker.vue'
import BackgroundPicker from '@components/ThemeBuilder/components/BackgroundPicker.vue'
const attrs = useAttrs()
const props = defineProps({
  type: { type: String, default: 'text' },
  value: { type: [String, Number, Object], default: null },
  placeholder: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
  rows: { type: Number, default: 3 },
  min: { type: Number, default: undefined },
  max: { type: Number, default: undefined },
  step: { type: Number, default: 1 },
  showTime: { type: Boolean, default: false },
  options: { type: Array, default: () => [] },
  minWidth: { type: [String, Number], default: '240px' },
  iconLeft: { type: String, default: '' },
  iconRight: { type: String, default: '' },
  searchable: { type: Boolean, default: true },
})
const emit = defineEmits(['update:value','change'])
const local = ref(props.value)
const popoverOpen = ref(false)
const isUpdatingFromProp = ref(false)

watch(() => props.value, (v) => {
  isUpdatingFromProp.value = true
  local.value = v
  // Reset flag after watcher cycle
  setTimeout(() => { isUpdatingFromProp.value = false }, 0)
})

// Computado para preview do gradiente
const gradientPreviewStyle = computed(() => {
  if (!local.value || !local.value.gradient) {
    return { background: '#f0f0f0' }
  }

  const gradient = local.value
  const stops = (gradient.gradient || []).sort((a, b) => a.position - b.position)
  const parts = stops.map(s => `${s.color || '#000000'} ${s.position}%`)
  const angle = gradient.gradientAngle || 0

  return {
    backgroundImage: parts.length ? `linear-gradient(${angle}deg, ${parts.join(', ')})` : 'none',
    backgroundColor: parts.length ? 'transparent' : '#f0f0f0'
  }
})

const proxy = computed(() => {
  if (!local.value || typeof local.value !== 'object') return local.value
  return new Proxy(local.value, {
    set(target, prop, value) {
      // @ts-ignore
      target[prop] = value
      local.value = Array.isArray(target) ? [...target] : { ...target }
      emit('update:value', local.value)
      emit('change', local.value)
      return true
    }
  })
})
const model = computed({
  get(){ return props.type === 'gradient' ? proxy.value : local.value },
  set(v){ 
    local.value = v 
    // Emit is handled by watcher
  }
})
watch(local, (v) => { 
  if (isUpdatingFromProp.value) return
  emit('update:value', v)
  emit('change', v) 
}, { deep: true })
const compName = computed(() => ({
  text: 'a-input',
  password: 'a-input-password',
  textarea: 'a-textarea',
  number: 'a-input-number',
  date: 'a-date-picker',
  time: 'a-time-picker',
  datetime: 'a-date-picker',
  daterange: 'a-range-picker',
  'date-week': 'a-date-picker',
  'date-month': 'a-date-picker',
  'date-quarter': 'a-date-picker',
  'date-year': 'a-date-picker',
  autocomplete: 'a-auto-complete',
  select: 'a-select',
}[props.type] || 'a-input'))
const isSelectWithIcon = computed(() => props.type === 'select' && !!props.iconLeft)
const inputStyle = computed(() => {
  const mw = typeof props.minWidth === 'number' ? props.minWidth + 'px' : props.minWidth
  const style = attrs.style ? attrs.style : { minWidth: mw }
  return style
})
const compProps = computed(() => {
  const mw = typeof props.minWidth === 'number' ? props.minWidth + 'px' : props.minWidth
  const style = attrs.style ? attrs.style : { minWidth: mw }
  const base = { placeholder: props.placeholder, disabled: props.disabled, style }
  if (props.type === 'textarea') return { ...base, rows: props.rows, ...attrs }
  if (props.type === 'number') return { ...base, min: props.min, max: props.max, step: props.step, ...attrs }
  if (props.type === 'date') return { ...base, ...attrs }
  if (props.type === 'datetime') return { ...base, showTime: true, ...attrs }
  if (props.type === 'time') return { ...base, ...attrs }
  if (props.type === 'daterange') return { ...base, ...attrs }
  if (props.type === 'date-week') return { ...base, picker: 'week', ...attrs }
  if (props.type === 'date-month') return { ...base, picker: 'month', ...attrs }
  if (props.type === 'date-quarter') return { ...base, picker: 'quarter', ...attrs }
  if (props.type === 'date-year') return { ...base, picker: 'year', ...attrs }
  if (props.type === 'autocomplete') return { ...base, options: props.options, ...attrs }
  if (props.type === 'select') return { ...base, options: props.options, allowClear: true, showSearch: props.searchable, filterOption: props.searchable ? undefined : false, ...attrs }
  return { ...base, ...attrs }
})
</script>

<style scoped>
:deep(.has-prefix-icon .ant-select-selector) { padding-left: 40px !important; }
:deep(.ant-select-selection-search-input) { padding-left: 30px !important; }
</style>
