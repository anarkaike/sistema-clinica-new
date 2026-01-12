<template>
  <div :class="directionClass">
    <!-- Grupo de botões segmentados (single ou multiple) -->
    <template v-if="type === 'segmented'">
      <div class="segmented-button-group" :class="{ 'segmented-button-group--icon-only': iconOnly }">
        <button
          v-for="(opt, index) in options"
          :key="opt.value"
          :class="[
            'segmented-button',
            {
              'segmented-button--active': isActive(opt.value),
              'segmented-button--first': index === 0,
              'segmented-button--last': index === options.length - 1,
              'segmented-button--icon-only': iconOnly
            }
          ]"
          :disabled="opt.disabled"
          @click="handleToggle(opt.value)"
        >
          <Icon v-if="opt.icon" :name="opt.icon" :size="iconOnly ? 18 : 16" />
          <span v-if="!iconOnly">{{ opt.label }}</span>
        </button>
      </div>
    </template>

    <!-- Radio/Checkbox existentes -->
    <component :is="isRadio ? 'a-radio-group' : 'a-checkbox-group'" v-model:value="model" v-bind="compProps" v-else>
      <template v-if="isRadio">
        <component :is="buttonStyle ? 'a-radio-button' : 'a-radio'" v-for="opt in options" :key="opt.value" :value="opt.value" :disabled="opt.disabled">
          <Icon v-if="opt.icon" :name="opt.icon" :size="16" />
          {{ opt.label }}
        </component>
      </template>
      <template v-else>
        <a-checkbox v-for="opt in options" :key="opt.value" :value="opt.value" :disabled="opt.disabled">
          <Icon v-if="opt.icon" :name="opt.icon" :size="16" />
          {{ opt.label }}
        </a-checkbox>
      </template>
    </component>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useAttrs } from 'vue'
import Icon from '@components/ui/Icon.vue'

const attrs = useAttrs()
const props = defineProps({
  type: { type: String, default: 'radio' }, // 'radio' | 'checkbox' | 'segmented'
  value: { type: [String, Array], default: null },
  options: { type: Array, default: () => [] }, // Para segmented com ícones: { value, label, icon }
  direction: { type: String, default: 'horizontal' }, // 'horizontal' | 'vertical'
  buttonStyle: { type: Boolean, default: false },
  multiple: { type: Boolean, default: false }, // Para segmented: permite múltipla seleção
  iconOnly: { type: Boolean, default: false }, // Para segmented: apenas ícones (sem labels)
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

.segmented-button-group--icon-only {
  border-radius: 8px;
}

.segmented-button {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.375rem;
  padding: 0.375rem 0.875rem;
  font-size: 0.8125rem;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  border: 1px solid rgb(229 231 235);
  background-color: rgb(255 255 255);
  color: rgb(17 24 39);
  cursor: pointer;
  transition: all 0.15s ease-in-out;
  user-select: none;
}

.segmented-button--icon-only {
  min-width: 36px;
  width: 36px;
  padding: 0.375rem;
  gap: 0;
}

.segmented-button:first-child {
  border-top-left-radius: 999px;
  border-bottom-left-radius: 999px;
}

.segmented-button:last-child {
  border-top-right-radius: 999px;
  border-bottom-right-radius: 999px;
}

.segmented-button--icon-only:first-child {
  border-top-left-radius: 8px;
  border-bottom-left-radius: 8px;
}

.segmented-button--icon-only:last-child {
  border-top-right-radius: 8px;
  border-bottom-right-radius: 8px;
}

.segmented-button:not(:hover):not(.segmented-button--active) {
  z-index: 1;
  background-color: rgb(249 250 251);
  border-color: rgb(209 213 219);
  cursor: pointer;
}

.segmented-button + .segmented-button {
  border-left: 1px solid #e5e7eb;
}

.segmented-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.segmented-button:focus-visible {
  outline: 2px solid rgba(124, 58, 237, 0.35);
  outline-offset: 2px;
}

.segmented-button--active {
  background-color: #7c3aed !important;
  color: #ffffff !important;
  border: 1px solid #7c3aed !important;
}

@media (prefers-color-scheme: dark) {
  .segmented-button-group {
    border: none;
    background: transparent;
    box-shadow: none;
  }

  .segmented-button {
    color: #cbd5f5;
  }

  .segmented-button + .segmented-button {
    border-left: 1px solid #e5e7eb;
  }

  .segmented-button:not(.segmented-button--active) {
    background-color: #ffffff;
    border: 1px solid #e5e7eb;
    color: #6b7280;
  }

  .segmented-button--active {
    background-color: #7c3aed !important;
    color: #ffffff !important;
    border: 1px solid #7c3aed !important;
  }
}
</style>
