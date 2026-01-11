<template>
  <div :class="directionClass">
    <!-- Grupo de botões segmentados (single ou multiple) -->
    <template v-if="type === 'segmented'">
      <div class="segmented-button-group">
        <button
          v-for="(opt, index) in options"
          :key="opt.value"
          :class="[
            'segmented-button',
            {
              'segmented-button--active': isActive(opt.value),
              'segmented-button--first': index === 0,
              'segmented-button--last': index === options.length - 1
            }
          ]"
          :disabled="opt.disabled"
          @click="handleToggle(opt.value)"
        >
          {{ opt.label }}
        </button>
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
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  min-width: 110px;
  padding: 0.5rem 1rem;
  border: none;
  background-color: transparent;
  font-size: 0.85rem;
  font-weight: 600;
  color: #475467;
  cursor: pointer;
  transition: color 0.2s ease, background 0.2s ease;
  border-radius: 0;
}

.segmented-button:first-child {
  border-top-left-radius: 999px;
  border-bottom-left-radius: 999px;
}

.segmented-button:last-child {
  border-top-right-radius: 999px;
  border-bottom-right-radius: 999px;
}

.segmented-button:not(.segmented-button--active) {
  background-color: #ffffff;
  border: 1px solid #e5e7eb;
  color: #6b7280;
}

.segmented-button + .segmented-button {
  border-left: 1px solid #e5e7eb;
}

.segmented-button:focus-visible {
  outline: 2px solid rgba(124, 58, 237, 0.35);
  outline-offset: 2px;
}

.segmented-button--active {
  background-color: #7c3aed;
  color: #ffffff;
  border: 1px solid #7c3aed;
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
    background-color: #7c3aed;
    color: #ffffff;
    border: 1px solid #7c3aed;
  }
}
</style>
