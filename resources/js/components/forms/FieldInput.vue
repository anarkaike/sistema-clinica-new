<template>
  <input v-if="type==='color'" type="color" v-model="model" :disabled="disabled" :style="inputStyle" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white" v-bind="attrs" />
  <BackgroundPicker
    v-else-if="type==='background'"
    v-model:modelValue="model"
    v-bind="attrs"
    class="w-full"
  />
  <GradientPicker v-else-if="type==='gradient'" v-model:gradient="model" v-bind="attrs" :asPopover="true" />
  <FieldInputMoney
    v-else-if="type==='money'"
    v-model:value="model"
    :placeholder="placeholder"
    :disabled="disabled"
    :min="min"
    :max="max"
    :theme="theme"
    :input-class="inputClass"
    :min-width="minWidth"
    v-bind="attrs"
  />
  <FieldInputCpf
    v-else-if="type==='cpf'"
    v-model:value="model"
    :placeholder="placeholder"
    :disabled="disabled"
    :theme="theme"
    :input-class="inputClass"
    :min-width="minWidth"
    v-bind="attrs"
  />
  <FieldInputCnpj
    v-else-if="type==='cnpj'"
    v-model:value="model"
    :placeholder="placeholder"
    :disabled="disabled"
    :theme="theme"
    :input-class="inputClass"
    :min-width="minWidth"
    v-bind="attrs"
  />
  <FieldInputCpfCnpj
    v-else-if="type==='cpf-cnpj'"
    v-model:value="model"
    :placeholder="placeholder"
    :disabled="disabled"
    :theme="theme"
    :input-class="inputClass"
    :min-width="minWidth"
    v-bind="attrs"
  />
  <FieldInputPhone
    v-else-if="props.type==='phone'"
    v-model:value="model"
    :id="id"
    :placeholder="placeholder"
    :disabled="disabled"
    :theme="theme"
    :input-class="inputClass"
    :min-width="minWidth"
    :mask="phoneMask"
    v-bind="attrs"
  />
  <FieldInputDate
    v-else-if="type==='date-pt-br'"
    v-model:value="model"
    :id="id"
    :placeholder="placeholder"
    :disabled="disabled"
    :theme="theme"
    :input-class="inputClass"
    :min-width="minWidth"
    v-bind="attrs"
  />
  <FieldTextEditor
    v-else-if="type==='richtext'"
    v-model:value="model"
    :placeholder="placeholder"
    :disabled="disabled"
    :theme="theme"
    v-bind="attrs"
  />
  <FieldToggle
    v-else-if="type==='switch' || type==='checkbox'"
    v-model:value="model"
    :type="type"
    :id="id"
    :disabled="disabled"
    :label="label"
    :labelPosition="labelPosition"
    :theme="theme"
    class="inline-block"
    v-bind="attrs"
  />
  <input v-else-if="type === 'password'" type="password" :value="model" @input="e => { model = e.target.value; emit('update:value', e.target.value); emit('change', e.target.value) }" :placeholder="compProps.placeholder" :disabled="compProps.disabled" :class="[inputClass, 'w-full']" @keypress="handleKeypress" @paste="handlePaste" v-bind="attrs" />
  <component v-else-if="!isSelectWithIcon && type !== 'phone'" :is="compName" v-model:value="model" v-bind="compProps" :class="inputClass" @keypress="handleKeypress" @paste="handlePaste">
    <template v-if="type==='textarea' && rows">
      <slot />
    </template>
    <template #prefix>
      <Icon v-if="iconLeft" :name="iconLeft" class="w-4 h-4 mr-2" :class="iconClass" />
      <slot name="prefix" />
    </template>
    <template #suffix>
      <slot name="suffix" />
      <Icon v-if="iconRight" :name="iconRight" class="w-4 h-4 ml-2" :class="iconClass" />
    </template>
  </component>
  <div v-else class="relative">
    <Icon v-if="iconLeft" :name="iconLeft" class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none z-10" :class="iconClass" />
    <input v-if="type === 'password'" type="password" :value="model" @input="e => { model = e.target.value; emit('update:value', e.target.value); emit('change', e.target.value) }" :placeholder="compProps.placeholder" :disabled="compProps.disabled" :class="[inputClass, 'has-prefix-icon']" @keypress="handleKeypress" @paste="handlePaste" v-bind="attrs" />
  <component v-else-if="type !== 'phone'" :is="compName" v-model:value="model" v-bind="compProps" :class="[inputClass, 'has-prefix-icon']" @keypress="handleKeypress" @paste="handlePaste" />
  </div>
</template>

<script>
export default {
  inheritAttrs: false
}
</script>

<script setup>
import { ref, computed, watch } from 'vue'
import { useAttrs } from 'vue'
import Icon from '@components/ui/Icon.vue'
import GradientPicker from '@components/ThemeBuilder/components/LibGradientPicker.vue'
import BackgroundPicker from '@components/ThemeBuilder/components/BackgroundPicker.vue'
import FieldInputMoney from './FieldInputMoney.vue'
import FieldInputCpf from './FieldInputCpf.vue'
import FieldInputCnpj from './FieldInputCnpj.vue'
import FieldInputCpfCnpj from './FieldInputCpfCnpj.vue'
import FieldInputPhone from './FieldInputPhone.vue'
import FieldInputDate from './FieldInputDate.vue'
import FieldTextEditor from './FieldTextEditor.vue'
import FieldToggle from './FieldToggle.vue'
const attrs = useAttrs()

const props = defineProps({
  type: { type: String, default: 'text' },
  value: { type: [String, Number, Object, Boolean], default: null },
  placeholder: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
  rows: { type: Number, default: 3 },
  min: { type: Number, default: undefined },
  max: { type: Number, default: undefined },
  step: { type: Number, default: 1 },
  showTime: { type: Boolean, default: false },
  options: { type: Array, default: () => [] },
  minWidth: { type: [String, Number], default: undefined },
  iconLeft: { type: String, default: '' },
  iconRight: { type: String, default: '' },
  searchable: { type: Boolean, default: true },
  theme: { type: String, default: 'light' },
  onlyNumbers: { type: Boolean, default: false },
  id: { type: String, default: undefined },
  label: { type: String, default: '' },
  labelPosition: { type: String, default: null },
  phoneMask: { type: String, default: 'br' },
})
const emit = defineEmits(['update:value','change'])
const local = ref(props.value)
const popoverOpen = ref(false)
const isUpdatingFromProp = ref(false)

const handleKeypress = (e) => {
  if (props.onlyNumbers) {
    const charCode = (e.which) ? e.which : e.keyCode
    if (charCode > 31 && (charCode < 48 || charCode > 57)) {
      e.preventDefault()
    }
  }
}

const handlePaste = (e) => {
  if (props.onlyNumbers) {
    e.preventDefault()
    const paste = (e.clipboardData || window.clipboardData).getData('text')
    const numbersOnly = paste.replace(/\D/g, '')
    if (numbersOnly) {
      const target = e.target
      const start = target.selectionStart || 0
      const end = target.selectionEnd || 0
      const currentValue = target.value || ''
      const newValue = currentValue.substring(0, start) + numbersOnly + currentValue.substring(end)
      local.value = newValue
      emit('update:value', newValue)
      emit('change', newValue)
      // Restaurar posição do cursor após atualização
      setTimeout(() => {
        target.setSelectionRange(start + numbersOnly.length, start + numbersOnly.length)
      }, 0)
    }
  }
}

const inputClass = computed(() => {
   const base = '!rounded-xl'
   const light = props.theme !== 'dark' ? 'field-input-light !bg-white' : ''
   
   // Success state: has value AND no error
   const error = attrs.error
   const hasError = !!error
   const val = local.value
   // Check if value is "filled" (not null, undefined, empty string)
   const hasValue = val !== null && val !== undefined && val !== '' && 
                    (typeof val !== 'object' || (Array.isArray(val) ? val.length > 0 : Object.keys(val).length > 0))
   
   const successClass = (hasValue && !hasError) ? '!border-green-500 !hover:border-green-500 !focus:border-green-500' : ''

   return [base, light, successClass].filter(Boolean).join(' ')
 })

 const iconClass = computed(() => {
   return props.theme === 'dark' ? 'text-white/70' : 'text-neutral-500'
 })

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
    emit('update:value', v)
    emit('change', v)
  }
})
const compName = computed(() => {
  return ({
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
    phone: 'a-input', // Evita duplicação, mas não será usado devido ao v-else-if
  }[props.type] || 'a-input')
})
const isSelectWithIcon = computed(() => {
  return props.type === 'select' && !!props.iconLeft;
})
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
  if (props.type === 'date') return { ...base, format: 'DD/MM/YYYY', valueFormat: 'YYYY-MM-DD', ...attrs }
  if (props.type === 'datetime') return { ...base, showTime: true, format: 'DD/MM/YYYY HH:mm', valueFormat: 'YYYY-MM-DD HH:mm:ss', ...attrs }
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

<style>
/* Estilos globais para tema claro (sem scoped para garantir aplicação nos componentes AntD) */
.field-input-light.ant-input-affix-wrapper,
.field-input-light.ant-input,
.field-input-light .ant-select-selector,
.field-input-light.ant-input-number,
.field-input-light.ant-picker,
.field-input-light.ant-textarea {
  background-color: #ffffff !important;
  background: #ffffff !important;
  color: #1f2937 !important;
  border-color: #e5e7eb !important;
}

/* Quando o input está dentro de um wrapper com a classe light, ele deve ser transparente */
.field-input-light.ant-input-affix-wrapper > input.ant-input {
  background-color: transparent !important;
  color: #1f2937 !important;
}

/* Garantir que inputs dentro de affix-wrapper tenham cor correta */
.field-input-light.ant-input-affix-wrapper input,
.field-input-light.ant-input-affix-wrapper .ant-input {
  color: #1f2937 !important;
}

/* Placeholders */
.field-input-light input::placeholder,
.field-input-light .ant-select-selection-placeholder,
.field-input-light .ant-picker-input input::placeholder {
  color: #9ca3af !important;
}

/* Ícones e setas */
.field-input-light .ant-select-arrow,
.field-input-light .ant-picker-suffix,
.field-input-light .anticon {
  color: #6b7280 !important;
}

/* Estados de hover e focus */
.field-input-light.ant-input-affix-wrapper:hover,
.field-input-light.ant-input:hover,
.field-input-light.ant-input:focus,
.field-input-light.ant-input-affix-wrapper:focus,
.field-input-light.ant-input-affix-wrapper-focused,
.field-input-light .ant-select-selector:hover,
.field-input-light .ant-select-focused .ant-select-selector {
  border-color: #c7d2fe !important;
  color: #1f2937 !important;
}

/* Garantir que texto digitado seja visível */
.field-input-light.ant-input-affix-wrapper input.ant-input,
.field-input-light.ant-input,
.field-input-light .ant-select-selection-item,
.field-input-light .ant-select-selection-search-input {
  color: #1f2937 !important;
}

/* Date picker inputs */
.field-input-light .ant-picker-input > input {
  color: #1f2937 !important;
}

/* Ajuste fino para borda de erro ser apenas 1px conforme solicitado */
.ant-input-status-error:not(.ant-input-disabled):not(.ant-input-borderless).ant-input,
.ant-input-status-error:not(.ant-input-disabled):not(.ant-input-borderless).ant-input:hover,
.ant-input-affix-wrapper-status-error:not(.ant-input-affix-wrapper-disabled):not(.ant-input-affix-wrapper-borderless).ant-input-affix-wrapper,
.ant-input-affix-wrapper-status-error:not(.ant-input-affix-wrapper-disabled):not(.ant-input-affix-wrapper-borderless).ant-input-affix-wrapper:hover {
    border-width: 1px !important;
    box-shadow: none !important;
}
</style>
