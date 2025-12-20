<template>
  <div :class="containerClass">
    <a-input
      :value="formattedValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :class="[wrapperClass, inputClass]"
      :style="inputStyle"
      @input="handleInput"
      @blur="handleBlur"
    >
      <template #prefix>
        <span :class="prefixClass">R$</span>
      </template>
    </a-input>
  </div>
</template>

<script setup lang="ts">
import { computed, watch, ref } from 'vue'

const props = defineProps({
  value: { type: [Number, String], default: null },
  placeholder: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
  min: { type: Number, default: undefined },
  max: { type: Number, default: undefined },
  theme: { type: String, default: 'light' },
  inputClass: { type: String, default: '' },
  minWidth: { type: [String, Number], default: undefined },
})

const emit = defineEmits(['update:value', 'change'])

// Valor formatado para exibição
const formattedValue = ref<string>('')
const isUserTyping = ref(false)

// Inicializa o valor formatado a partir do prop value
// Só atualiza se não estiver digitando (para evitar conflito com handleInput)
watch(() => props.value, (newValue) => {
  if (isUserTyping.value) {
    return // Não atualiza enquanto usuário está digitando
  }
  
  if (newValue === null || newValue === undefined || newValue === '') {
    formattedValue.value = ''
  } else {
    const num = typeof newValue === 'string' ? parseFloat(newValue.replace(/[^\d,.-]/g, '').replace(',', '.')) : newValue
    if (!isNaN(num)) {
      formattedValue.value = formatMoney(num)
    } else {
      formattedValue.value = ''
    }
  }
}, { immediate: true })

// Formata o valor para exibição (1 234,56)
function formatMoney(value: number): string {
  if (isNaN(value) || value === null || value === undefined) {
    return ''
  }
  
  // Formata com vírgula para decimal e espaço para milhares
  const parts = value.toFixed(2).split('.')
  const integerPart = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ' ')
  const decimalPart = parts[1]
  
  return `${integerPart},${decimalPart}`
}

// Converte o valor formatado de volta para número
function parseMoney(value: string): number {
  if (!value || value.trim() === '') {
    return 0
  }
  
  // Remove espaços e substitui vírgula por ponto
  const cleaned = value.replace(/\s/g, '').replace(',', '.')
  const num = parseFloat(cleaned)
  
  return isNaN(num) ? 0 : num
}

// Manipula input do usuário (formata automaticamente como monetário)
// Os dois últimos dígitos são sempre centavos
const handleInput = (e: Event) => {
  isUserTyping.value = true
  const target = e.target as HTMLInputElement
  let value = target.value
  
  // Remove tudo exceto dígitos
  const digitsOnly = value.replace(/\D/g, '')
  
  // Se não há dígitos, limpa o campo
  if (!digitsOnly) {
    formattedValue.value = ''
    emit('update:value', 0)
    emit('change', 0)
    setTimeout(() => { isUserTyping.value = false }, 0)
    return
  }
  
  // Converte para número e divide por 100 para ter centavos
  // Exemplo: "123" -> 123 / 100 = 1.23
  // Exemplo: "1234" -> 1234 / 100 = 12.34
  const numericValue = parseInt(digitsOnly, 10) / 100
  
  // Formata o valor automaticamente
  formattedValue.value = formatMoney(numericValue)
  
  // Emite o valor numérico
  emit('update:value', numericValue)
  emit('change', numericValue)
  
  // Reset flag após processamento
  setTimeout(() => { isUserTyping.value = false }, 0)
}

// Formata o valor ao perder o foco
const handleBlur = () => {
  const numericValue = parseMoney(formattedValue.value)
  
  // Aplica validações min/max
  let finalValue = numericValue
  if (props.min !== undefined && finalValue < props.min) {
    finalValue = props.min
  }
  if (props.max !== undefined && finalValue > props.max) {
    finalValue = props.max
  }
  
  // Formata o valor final
  formattedValue.value = formatMoney(finalValue)
  
  // Emite o valor numérico final
  emit('update:value', finalValue)
  emit('change', finalValue)
}

const containerClass = computed(() => {
  return props.theme === 'dark' ? 'formfield-dark' : ''
})

const wrapperClass = computed(() => {
  const base = '!rounded-xl'
  const light = props.theme !== 'dark' ? 'field-input-light !bg-white' : ''
  return [base, light, props.inputClass].filter(Boolean).join(' ')
})

const inputClass = computed(() => {
  return props.theme === 'dark' ? 'field-input-dark' : ''
})

const prefixClass = computed(() => {
  return props.theme === 'dark' ? 'text-white/70' : 'text-neutral-500'
})

const inputStyle = computed(() => {
  const mw = typeof props.minWidth === 'number' ? props.minWidth + 'px' : props.minWidth
  return mw ? { minWidth: mw } : undefined
})
</script>

<style scoped>
/* Estilos para tema escuro */
.field-input-dark {
  background-color: #4B5455 !important;
  color: #ffffff !important;
  border-color: rgb(255 255 255 / 0.2) !important;
}

.field-input-dark::placeholder {
  color: rgba(255, 255, 255, 0.5) !important;
}

.field-input-dark:hover {
  border-color: rgb(255 255 255 / 0.4) !important;
}

.field-input-dark:focus,
.field-input-dark-focused {
  border-color: rgb(255 255 255 / 0.6) !important;
  box-shadow: none !important;
}
</style>

<style>
/* Estilos globais para tema claro (sem scoped para garantir aplicação nos componentes AntD) */
.field-input-light.ant-input,
.field-input-light.ant-input-affix-wrapper {
  background-color: #ffffff !important;
  border-color: #e5e7eb !important;
  color: #1f2937 !important;
}

.field-input-light.ant-input-affix-wrapper > input.ant-input {
  background-color: transparent !important;
  color: #1f2937 !important;
}

.field-input-light.ant-input:hover,
.field-input-light.ant-input-affix-wrapper:hover {
  border-color: #d1d5db !important;
}

.field-input-light.ant-input:focus,
.field-input-light.ant-input-focused,
.field-input-light.ant-input-affix-wrapper:focus,
.field-input-light.ant-input-affix-wrapper-focused {
  border-color: #3b82f6 !important;
}

/* Estilos para tema escuro */
.formfield-dark :deep(.ant-input),
.formfield-dark :deep(.ant-input-affix-wrapper) {
  background-color: #4B5455 !important;
  color: #ffffff !important;
  border-color: rgb(255 255 255 / 0.2) !important;
}

.formfield-dark :deep(.ant-input-affix-wrapper > input.ant-input) {
  background-color: transparent !important;
  color: #ffffff !important;
}

.formfield-dark :deep(.ant-input:hover),
.formfield-dark :deep(.ant-input-affix-wrapper:hover) {
  border-color: rgb(255 255 255 / 0.4) !important;
}

.formfield-dark :deep(.ant-input:focus),
.formfield-dark :deep(.ant-input-focused),
.formfield-dark :deep(.ant-input-affix-wrapper:focus),
.formfield-dark :deep(.ant-input-affix-wrapper-focused) {
  border-color: rgb(255 255 255 / 0.6) !important;
  box-shadow: none !important;
}

/* Garantir que o prefix apareça e tenha estilo correto */
.ant-input-affix-wrapper .ant-input-prefix {
  display: flex !important;
  align-items: center !important;
  margin-right: 4px !important;
}

.formfield-dark .ant-input-affix-wrapper .ant-input-prefix {
  color: rgba(255, 255, 255, 0.7) !important;
}
</style>

