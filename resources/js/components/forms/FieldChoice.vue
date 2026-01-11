<template>
  <div :class="directionClass">
    <!-- Grupo de botões segmentados (single ou multiple) -->
    <template v-if="type === 'segmented'">
      <div class="segmented-button-group">
        <GlobalButton
          v-for="(opt, index) in options"
          :key="opt.value"
          :label="opt.label"
          :icon="opt.icon"
          :icon-position="opt.iconPosition || 'left'"
          :class="[
            'segmented-button',
            {
              'segmented-button--active': isActive(opt.value),
              'segmented-button--first': index === 0,
              'segmented-button--last': index === options.length - 1
            }
          ]"
          :disabled="opt.disabled"
          :appearance="isActive(opt.value) ? 'solid' : 'soft'"
          :color="isActive(opt.value) ? 'primary' : 'neutral'"
          size="sm"
          @click="handleToggle(opt.value)"
        />
      </div>
    </template>

    <!-- Radio/Checkbox existentes -->
    <component :is="isRadio ? 'a-radio-group' : 'a-checkbox-group'" v-model:value="model" v-bind="compProps" v-else>
      <template v-if="isRadio">
        <component :is="buttonStyle ? 'a-radio-button' : 'a-radio'" v-for="opt in options" :key="opt.value" :value="opt.value" :disabled="opt.disabled">
          {{ opt.label }}
        </component>
      </template>
      <template v-else>
        <a-checkbox v-for="opt in options" :key="opt.value" :value="opt.value" :disabled="opt.disabled">{{ opt.label }}</a-checkbox>
      </template>
    </component>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAttrs } from 'vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
const attrs = useAttrs()
const props = defineProps({
  type: { type: String, default: 'radio' }, // 'radio' | 'checkbox' | 'segmented'
  value: { type: [String, Array], default: null },
  options: { type: Array, default: () => [] },
  direction: { type: String, default: 'horizontal' }, // 'horizontal' | 'vertical'
  buttonStyle: { type: Boolean, default: false },
  multiple: { type: Boolean, default: false }, // Para segmented: permite múltipla seleção
})
const emit = defineEmits(['update:value','change'])

const isRadio = computed(() => props.type === 'radio')
const isSegmented = computed(() => props.type === 'segmented')

const model = computed({
  get(){ return props.value },
  set(v){ emit('update:value', v); emit('change', v) }
})

// Lógica para segmented buttons
const isActive = (optionValue) => {
  if (props.multiple) {
    // Multiple selection: array de valores
    return Array.isArray(props.value) && props.value.includes(optionValue)
  } else {
    // Single selection: valor único
    return props.value === optionValue
  }
}

const handleToggle = (optionValue) => {
  if (props.multiple) {
    // Toggle para múltipla seleção
    const currentValues = Array.isArray(props.value) ? [...props.value] : []
    const index = currentValues.indexOf(optionValue)

    if (index > -1) {
      // Remove se já está selecionado
      currentValues.splice(index, 1)
    } else {
      // Adiciona se não está selecionado
      currentValues.push(optionValue)
    }

    model.value = currentValues
  } else {
    // Single selection: seta o valor diretamente
    model.value = props.value === optionValue ? null : optionValue
  }
}

const compProps = computed(() => ({ ...attrs }))
const directionClass = computed(() => props.direction === 'vertical' ? 'flex flex-col gap-2' : 'flex flex-row flex-wrap gap-2')
</script>

<style scoped>
.segmented-button-group {
  display: inline-flex;
  border: none;
  border-radius: 999px;
  background: transparent;
  box-shadow: none;
  overflow: hidden;
}

.segmented-button {
  flex: 1 1 0;
  border-radius: 0 !important;
  margin: 0 !important;
  min-width: 110px;
}

.segmented-button:first-child {
  border-top-left-radius: 999px !important;
  border-bottom-left-radius: 999px !important;
}

.segmented-button:last-child {
  border-top-right-radius: 999px !important;
  border-bottom-right-radius: 999px !important;
}

.segmented-button + .segmented-button {
  border-left: 1px solid #e5e7eb;
  margin-left: -1px !important;
}

/* Ajustes para GlobalButton em modo segmented */
.segmented-button :deep(.ant-btn) {
  border-radius: 0 !important;
  border-right: none !important;
  border-left: 1px solid #e5e7eb !important;
  margin: 0 !important;
}

.segmented-button:first-child :deep(.ant-btn) {
  border-top-left-radius: 999px !important;
  border-bottom-left-radius: 999px !important;
  border-left: 1px solid #e5e7eb !important;
}

.segmented-button:last-child :deep(.ant-btn) {
  border-top-right-radius: 999px !important;
  border-bottom-right-radius: 999px !important;
  border-right: 1px solid #e5e7eb !important;
}

.segmented-button.segmented-button--active :deep(.ant-btn) {
  background-color: #7c3aed !important;
  border-color: #7c3aed !important;
  color: #ffffff !important;
}

.segmented-button:not(.segmented-button--active) :deep(.ant-btn) {
  background-color: #ffffff !important;
  border-color: #e5e7eb !important;
  color: #6b7280 !important;
}

.segmented-button:not(.segmented-button--active) :deep(.ant-btn:hover) {
  background-color: #f8fafc !important;
  border-color: #d1d5db !important;
}

@media (prefers-color-scheme: dark) {
  .segmented-button-group {
    border: none;
    background: transparent;
    box-shadow: none;
  }

  .segmented-button + .segmented-button {
    border-left: 1px solid #e5e7eb;
  }

  .segmented-button:not(.segmented-button--active) :deep(.ant-btn) {
    background-color: #ffffff !important;
    border-color: #e5e7eb !important;
    color: #6b7280 !important;
  }

  .segmented-button.segmented-button--active :deep(.ant-btn) {
    background-color: #7c3aed !important;
    border-color: #7c3aed !important;
    color: #ffffff !important;
  }
}
</style>
