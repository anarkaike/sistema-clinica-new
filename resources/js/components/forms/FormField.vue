<template>
  <a-form-item
    :name="name"
    v-bind="$attrs"
    :class="{'text-center': type === 'image' || type === 'icon', 'rating-10-form-item': type === 'rating-10'}"
    :validate-status="error ? 'error' : undefined"
    :help="error"
  >
    <FormLabel
      v-if="type !== 'gradient' && type !== 'switch' && type !== 'checkbox'"
      :for-id="id"
      :text="label"
      :theme="theme"
      :required="required"
      :class="type === 'rating-10' ? 'rating-10-label' : ''"
    />
    <div :class="[themeClass, (type === 'switch' || type === 'checkbox') ? 'switch-field-wrapper' : '', error ? 'field-error' : '']">
      <template v-if="type === 'image'">
        <ImageUploadField v-model:value="model" :id="id" :variant="imageVariant" />
      </template>
      <template v-else-if="type === 'icon'">
        <IconPickerInput v-model="model" />
      </template>
      <template v-else-if="type === 'color'">
        <ColorPickerInput v-model="model" />
      </template>
      <template v-else-if="type === 'rating-10'">
        <div class="rating-10-field">
          <FieldScale
            type="rate"
            :value="(model as number)"
            :count="10"
            class="rating-10-stars"
            @update:value="(val) => { emit('update:value', val); emit('change', val) }"
          />
        </div>
      </template>
      <template v-else-if="type === 'segmented'">
        <FieldChoice
          v-model:value="model"
          type="segmented"
          :options="options"
          :multiple="multiple"
          :icon-only="iconOnly"
          v-bind="attrs"
        />
      </template>
      <template v-else>
        <FieldInput
          v-model:value="model"
          :type="type"
          :id="id"
          :placeholder="placeholder"
          :disabled="disabled"
          :theme="theme"
          :searchable="searchable"
          :min="minWidth ? undefined : undefined"
          :rows="rows"
          :options="options"
          :label="label"
          :labelPosition="effectiveLabelPosition"
          :onlyNumbers="onlyNumbers"
          :phoneMask="phoneMask"
          :class="inputWidthClass"
        />
      </template>
    </div>
  </a-form-item>
</template>

<script setup lang="ts">
import { computed, useAttrs } from 'vue'
import FieldInput from '@components/forms/FieldInput.vue'
import FormLabel from './FormLabel.vue'
import ImageUploadField from './ImageUploadField.vue'
import IconPickerInput from './IconPickerInput.vue'
import ColorPickerInput from './ColorPickerInput.vue'
import FieldScale from './FieldScale.vue'
import FieldChoice from './FieldChoice.vue'

const attrs = useAttrs()

const props = defineProps({
  name: { type: [String, Array], default: undefined },
  id: { type: String, required: true },
  label: { type: String, default: '' },
  theme: { type: String, default: 'light' },
  type: { type: String, default: 'text' },
  value: { type: [String, Number, Object, Boolean], default: null },
  placeholder: { type: String, default: '' },
  autocomplete: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
  inputClass: { type: String, default: '' },
  iconLeft: { type: String, default: '' },
  iconRight: { type: String, default: '' },
  options: { type: Array, default: () => [] },
  searchable: { type: Boolean, default: true },
  minWidth: { type: [String, Number], default: undefined },
  maxlength: { type: [String, Number], default: undefined },
  onlyNumbers: { type: Boolean, default: false },
  imageVariant: { type: String, default: 'inline', validator: (value: string) => ['inline', 'square'].includes(value) },
  rows: { type: Number, default: 3 },
  labelPosition: { type: String, default: null, validator: (value: string | null) => !value || ['top', 'bottom', 'left', 'right'].includes(value) },
  phoneMask: { type: String, default: 'br' },
  error: { type: String, default: undefined },
  required: { type: Boolean, default: false },
  multiple: { type: Boolean, default: false }, // Para segmented: permite múltipla seleção
  iconOnly: { type: Boolean, default: false }, // Para segmented: apenas ícones (sem labels)
})
const emit = defineEmits(['update:value','change'])

// Garantir que labelPosition funcione tanto com camelCase quanto kebab-case
const effectiveLabelPosition = computed(() => {
  return props.labelPosition || (attrs as any)['label-position'] || null
})

const model = computed({
  get(){ return (props as any).value },
  set(v){ emit('update:value', v); emit('change', v) }
})
const inputClass = computed(() => {
  const dark = props.theme === 'dark' ? '!border-white/20 !focus:border-white/60' : ''
  return [props.inputClass, dark].filter(Boolean).join(' ')
})
const themeClass = computed(() => (props.theme === 'dark' ? 'formfield-dark' : ''))
const inputWidthClass = computed(() => {
  // Não aplicar w-full para switch e checkbox
  if (props.type === 'switch' || props.type === 'checkbox') {
    return ''
  }
  return 'w-full!'
})
const inputProps = computed(() => {
  const propsToPass = {
    id: props.id,
    type: props.type,
    label: props.label,
    placeholder: props.placeholder,
    autocomplete: props.autocomplete,
    disabled: props.disabled,
    class: inputClass.value,
    'icon-left': props.iconLeft,
    'icon-right': props.iconRight,
    options: props.options,
    searchable: (props as any).searchable === false ? false : true,
    minWidth: props.minWidth,
    maxlength: props.maxlength,
    onlyNumbers: props.onlyNumbers,
    rows: props.rows,
    ...attrs, // Incluir todos os atributos passados (incluindo data-cy)
  }
  return propsToPass
})
</script>

<style scoped>
/* Garantir que o wrapper do switch não force layout vertical */
.switch-field-wrapper {
  display: flex !important;
  flex-direction: row !important;
  align-items: center !important;
}

:deep(.ant-select .ant-select-selector) {
  border-radius: 0.75rem !important;
}
.formfield-dark :deep(.ant-input),
.formfield-dark :deep(.ant-input-affix-wrapper),
.formfield-dark :deep(.ant-input-number),
.formfield-dark :deep(.ant-picker),
.formfield-dark :deep(.ant-select .ant-select-selector),
.formfield-dark :deep(.ant-cascader-picker),
.formfield-dark :deep(.ant-textarea) {
  border-color: rgb(255 255 255 / 0.2) !important;
  box-shadow: none !important;
}
.formfield-dark :deep(.ant-input:hover),
.formfield-dark :deep(.ant-input:focus),
.formfield-dark :deep(.ant-input-affix-wrapper:hover),
.formfield-dark :deep(.ant-input-affix-wrapper:focus),
.formfield-dark :deep(.ant-input-affix-wrapper:focus-within),
.formfield-dark :deep(.ant-input-affix-wrapper-focused),
.formfield-dark :deep(.ant-input-number:hover),
.formfield-dark :deep(.ant-input-number-focused),
.formfield-dark :deep(.ant-picker:hover),
.formfield-dark :deep(.ant-picker-focused),
.formfield-dark :deep(.ant-select:hover .ant-select-selector),
.formfield-dark :deep(.ant-select-focused .ant-select-selector),
.formfield-dark :deep(.ant-cascader-picker:hover),
.formfield-dark :deep(.ant-cascader-picker-focused),
.formfield-dark :deep(.ant-auto-complete .ant-input:hover),
.formfield-dark :deep(.ant-auto-complete .ant-input:focus) {
  border-color: rgb(255 255 255 / 0.6) !important;
  box-shadow: none !important;
}

/* Garantir foco via parent */
.formfield-dark:focus-within :deep(.ant-input),
.formfield-dark:focus-within :deep(.ant-input-affix-wrapper),
.formfield-dark:focus-within :deep(.ant-input-number),
.formfield-dark:focus-within :deep(.ant-picker),
.formfield-dark:focus-within :deep(.ant-select .ant-select-selector),
.formfield-dark:focus-within :deep(.ant-cascader-picker),
.formfield-dark:focus-within :deep(.ant-auto-complete .ant-input) {
  border-color: rgb(255 255 255 / 0.6) !important;
  box-shadow: none !important;
}

.formfield-dark :deep(.ant-select .ant-select-selector) {
  background-color: #4B5455 !important;
  color: #ffffff !important;
  border-radius: 0.75rem !important;
}
.formfield-dark :deep(.ant-select-selection-item),
.formfield-dark :deep(.ant-select-selection-placeholder) {
  color: rgba(255,255,255,0.7) !important;
}
.formfield-dark :deep(.ant-select-arrow .anticon),
.formfield-dark :deep(.ant-select-clear .anticon) {
  color: #ffffff !important;
}
.formfield-dark :deep(.ant-select-clear),
.formfield-dark :deep(.ant-select-clear:hover),
.formfield-dark :deep(.ant-select-clear:focus),
.formfield-dark :deep(.ant-select-clear:active) {
  background-color: transparent !important;
  margin-right: 1.2rem;
}
.formfield-dark :deep(.ant-select-arrow),
.formfield-dark :deep(.ant-select-arrow:hover),
.formfield-dark :deep(.ant-select-arrow:focus) {
  background-color: transparent !important;
}

/* Estilos compactos para rating-10 */
.rating-10-field {
  margin-top: -0.25rem;
}

.rating-10-field :deep(.ant-rate) {
  font-size: 14px;
  line-height: 1;
}

.rating-10-field :deep(.ant-rate-star) {
  margin-right: 2px;
  font-size: 14px;
}

.rating-10-field :deep(.ant-rate-star-first),
.rating-10-field :deep(.ant-rate-star-second) {
  font-size: 14px;
}

.rating-10-label {
  margin-bottom: 0.25rem !important;
}

.rating-10-form-item :deep(.ant-form-item) {
  margin-bottom: 0 !important;
}

.rating-10-form-item :deep(.ant-form-item-control) {
  line-height: 1.2;
}

/* Estilos para campos com erro - destaque visual global */
.field-error :deep(.ant-input),
.field-error :deep(.ant-input-affix-wrapper),
.field-error :deep(.ant-input-number),
.field-error :deep(.ant-picker),
.field-error :deep(.ant-select .ant-select-selector),
.field-error :deep(.ant-cascader-picker),
.field-error :deep(.ant-textarea) {
  border-color: #ff4d4f !important;
  border-width: 2px !important;
}

/* Texto vermelho nos campos com erro */
.field-error :deep(.ant-input),
.field-error :deep(.ant-input-affix-wrapper input),
.field-error :deep(.ant-input-number input),
.field-error :deep(.ant-picker input),
.field-error :deep(.ant-select .ant-select-selection-item),
.field-error :deep(.ant-select .ant-select-selection-placeholder),
.field-error :deep(.ant-textarea) {
  color: #ff4d4f !important;
}

/* Label vermelho quando há erro */
.field-error :deep(.ant-form-item-label > label) {
  color: #ff4d4f !important;
  font-weight: 600 !important;
}

.field-error :deep(.ant-input:focus),
.field-error :deep(.ant-input-affix-wrapper:focus),
.field-error :deep(.ant-input-affix-wrapper:focus-within),
.field-error :deep(.ant-input-affix-wrapper-focused),
.field-error :deep(.ant-input-number:focus),
.field-error :deep(.ant-input-number-focused),
.field-error :deep(.ant-picker:focus),
.field-error :deep(.ant-picker-focused),
.field-error :deep(.ant-select:focus .ant-select-selector),
.field-error :deep(.ant-select-focused .ant-select-selector),
.field-error :deep(.ant-cascader-picker:focus),
.field-error :deep(.ant-cascader-picker-focused),
.field-error :deep(.ant-textarea:focus) {
  border-color: #ff4d4f !important;
  box-shadow: 0 0 0 2px rgba(255, 77, 79, 0.2) !important;
}

/* Mensagem de erro - mais visível */
:deep(.ant-form-item-explain-error) {
  color: #ff4d4f !important;
  font-size: 0.875rem !important;
  font-weight: 600 !important;
  margin-top: 0.25rem !important;
  padding: 0.25rem 0.5rem !important;
  background-color: rgba(255, 77, 79, 0.1) !important;
  border-radius: 4px !important;
}
</style>
