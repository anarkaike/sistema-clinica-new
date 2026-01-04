<template>
  <span v-if="isSwitch && label" class="switch-with-label" style="display: inline-flex !important; flex-direction: row !important; align-items: center !important; gap: 0.5rem !important; white-space: nowrap !important;">
    <label
      v-if="labelPosition === 'left' || labelPosition === 'top'"
      :for="inputId"
      :class="labelClass"
      style="display: inline-block !important;"
      @click.prevent="toggleFromLabel"
    >{{ label }}</label>
    <a-switch
      :id="inputId"
      v-model:checked="model"
      v-bind="compAttrs"
      :class="switchClass"
      style="flex-shrink: 0 !important;"
    />
    <label
      v-if="labelPosition === 'right' || labelPosition === 'bottom' || !labelPosition"
      :for="inputId"
      :class="labelClass"
      style="display: inline-block !important;"
      @click.prevent="toggleFromLabel"
    >{{ label }}</label>
  </span>
  <component
    v-else
    :is="isSwitch ? 'a-switch' : 'a-checkbox'"
    v-model:checked="model"
    v-bind="compAttrs"
    :class="switchClass"
  >
    <template v-if="!isSwitch && label" #default>{{ label }}</template>
  </component>
</template>

<script setup>
import { computed } from 'vue'
import { useAttrs } from 'vue'
import { ref } from 'vue'
const attrs = useAttrs()
const props = defineProps({
  type: { type: String, default: 'checkbox' },
  id: { type: String, default: '' },
  value: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  label: { type: String, default: '' },
  labelPosition: { 
    type: String, 
    default: null,
    validator: (value) => !value || ['top', 'bottom', 'left', 'right'].includes(value)
  },
  theme: { type: String, default: 'light' },
})
const emit = defineEmits(['update:value','change'])
const isSwitch = computed(() => props.type === 'switch')
const generatedId = ref(`field-toggle-${Math.random().toString(36).slice(2, 10)}`)
const inputId = computed(() => props.id || generatedId.value)
const model = computed({
  get(){ return props.value },
  set(v){ emit('update:value', v); emit('change', v) }
})
const toggleFromLabel = () => {
  if (props.disabled) return
  model.value = !model.value
}
const switchClass = computed(() => {
  return isSwitch.value ? 'field-switch-normal' : ''
})
const containerStyle = computed(() => {
  if (!props.label) return {}
  const position = props.labelPosition || 'right'
  
  // SEMPRE usar row para right/left ou quando não especificado
  if (position === 'right' || position === 'left' || !props.labelPosition) {
    return {
      display: 'flex',
      flexDirection: 'row',
      alignItems: 'center',
      gap: '0.5rem'
    }
  }
  // Apenas top/bottom usam column
  if (position === 'top' || position === 'bottom') {
    return {
      display: 'flex',
      flexDirection: 'column',
      alignItems: position === 'top' ? 'flex-start' : 'flex-end',
      gap: '0.25rem'
    }
  }
  // Padrão: sempre row
  return {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: '0.5rem'
  }
})
const labelClass = computed(() => {
  const base = 'text-xs whitespace-nowrap select-none'
  const spacing = props.labelPosition === 'left' || props.labelPosition === 'top' ? 'mr-2' : 'ml-2'
  const themeClass = (attrs.theme === 'dark' || props.theme === 'dark') ? 'text-white/70' : 'text-neutral-600'
  const interactionClass = props.disabled ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'
  return [base, spacing, themeClass, interactionClass].filter(Boolean).join(' ')
})
const compAttrs = computed(() => {
  const { type: _t, id: _id, value: _v, disabled: _d, label: _l, labelPosition: _lp, theme: _th, ...rest } = props
  const filteredAttrs = { ...attrs }
  if (filteredAttrs.class) {
    const classes = Array.isArray(filteredAttrs.class) 
      ? filteredAttrs.class 
      : (typeof filteredAttrs.class === 'string' ? filteredAttrs.class.split(' ') : [])
    filteredAttrs.class = classes
      .filter((c) => typeof c === 'string' && !c.includes('w-full') && !c.includes('w-'))
      .join(' ')
  }
  return { ...rest, ...filteredAttrs }
})
</script>

<style scoped>
.field-switch-normal :deep(.ant-switch) {
  width: auto !important;
  min-width: auto !important;
  max-width: none !important;
  flex-shrink: 0 !important;
}

.switch-with-label {
  display: flex !important;
  flex-direction: row !important;
  align-items: center !important;
  gap: 0.5rem !important;
}
</style>

<style>
/* Estilo global para garantir que switches não fiquem largos */
.ant-form-item-control-input-content .ant-switch,
.ant-form-item-control-input-content > div > .ant-switch,
.ant-form-item-control-input-content > .ant-switch,
.ant-form-item-control-input-content > .inline-block .ant-switch,
.ant-form-item-control-input-content > .inline-block > .ant-switch,
.ant-form-item-control-input-content > div.inline-block .ant-switch,
.ant-form-item-control-input-content > div.inline-block > .ant-switch {
  width: 44px !important;
  min-width: 44px !important;
  max-width: 44px !important;
  flex-shrink: 0 !important;
  display: inline-block !important;
}

/* Garantir que o wrapper do switch também não fique largo */
.ant-form-item-control-input-content > .inline-block,
.ant-form-item-control-input-content > div.inline-block {
  width: auto !important;
  display: inline-block !important;
  flex-shrink: 0 !important;
}

/* Forçar layout horizontal para switches com label - MUITO ESPECÍFICO */
.ant-form-item-control-input-content > .inline-block > .switch-with-label,
.ant-form-item-control-input-content > div.inline-block > .switch-with-label,
.ant-form-item-control-input-content .inline-block .switch-with-label,
.ant-form-item-control-input-content .switch-with-label,
.ant-form-item-control-input-content > div > .switch-with-label,
.ant-form-item-control-input-content > div > div > .switch-with-label,
.switch-with-label {
  display: flex !important;
  flex-direction: row !important;
  align-items: center !important;
  gap: 0.5rem !important;
  flex-wrap: nowrap !important;
}

/* Garantir que NUNCA seja column - SOBRESCREVER QUALQUER flex-col */
.ant-form-item-control-input-content .switch-with-label[class*="flex-col"],
.ant-form-item-control-input-content > div .switch-with-label[class*="flex-col"],
.ant-form-item-control-input-content .switch-with-label,
.ant-form-item-control-input-content > div > .switch-with-label,
.switch-with-label {
  flex-direction: row !important;
}

/* Garantir que o label seja visível */
.switch-with-label > span,
.ant-form-item-control-input-content .switch-with-label > span,
.ant-form-item-control-input-content > div .switch-with-label > span,
.ant-form-item-control-input-content > div > div .switch-with-label > span {
  display: inline-block !important;
  visibility: visible !important;
  opacity: 1 !important;
  color: rgb(75 85 99) !important;
  font-size: 0.75rem !important;
  line-height: 1rem !important;
  white-space: nowrap !important;
  flex-shrink: 0 !important;
}

/* Garantir que o container switch-with-label seja inline-flex horizontal */
.switch-with-label,
.ant-form-item-control-input-content .switch-with-label,
.ant-form-item-control-input-content > div .switch-with-label,
.ant-form-item-control-input-content > div > div .switch-with-label {
  display: inline-flex !important;
  flex-direction: row !important;
  align-items: center !important;
  gap: 0.5rem !important;
  white-space: nowrap !important;
}
</style>
