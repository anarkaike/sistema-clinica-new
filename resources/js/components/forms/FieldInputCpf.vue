<template>
  <a-input
    :value="formattedValue"
    :placeholder="placeholder"
    :disabled="disabled"
    :class="[wrapperClass, inputClass]"
    :style="inputStyle"
    @input="handleInput"
    @blur="handleBlur"
    @keypress="handleKeypress"
    maxlength="14"
  />
</template>

<script setup lang="ts">
import { computed, watch, ref } from 'vue'

const props = defineProps({
  value: { type: [String, Number], default: null },
  placeholder: { type: String, default: '' },
  disabled: { type: Boolean, default: false },
  theme: { type: String, default: 'light' },
  inputClass: { type: String, default: '' },
  minWidth: { type: [String, Number], default: undefined },
})

const emit = defineEmits(['update:value', 'change'])

// Valor formatado para exibição
const formattedValue = ref<string>('')
const isUserTyping = ref(false)

// Inicializa o valor formatado a partir do prop value
watch(() => props.value, (newValue) => {
  if (isUserTyping.value) {
    return // Não atualiza enquanto usuário está digitando
  }
  
  // Converte para string e remove formatação para comparar
  const stringValue = newValue === null || newValue === undefined || newValue === '' ? '' : String(newValue)
  const unformattedValue = unformatCpf(stringValue)
  
  // Compara com o valor atual formatado (sem formatação) para evitar atualizações desnecessárias
  const currentUnformatted = unformatCpf(formattedValue.value)
  
  if (currentUnformatted === unformattedValue) {
    return // Valor não mudou, não atualiza
  }
  
  // Atualiza o valor formatado
  if (unformattedValue === '') {
    formattedValue.value = ''
  } else {
    formattedValue.value = formatCpf(unformattedValue)
  }
}, { immediate: true })

// Formata CPF: 000.000.000-00
function formatCpf(value: string): string {
  if (!value) return ''
  
  // Remove tudo exceto dígitos
  const digitsOnly = value.replace(/\D/g, '')
  
  // Limita a 11 dígitos
  const limited = digitsOnly.slice(0, 11)
  
  // Aplica máscara
  if (limited.length <= 3) {
    return limited
  } else if (limited.length <= 6) {
    return `${limited.slice(0, 3)}.${limited.slice(3)}`
  } else if (limited.length <= 9) {
    return `${limited.slice(0, 3)}.${limited.slice(3, 6)}.${limited.slice(6)}`
  } else {
    return `${limited.slice(0, 3)}.${limited.slice(3, 6)}.${limited.slice(6, 9)}-${limited.slice(9, 11)}`
  }
}

// Remove formatação (retorna apenas dígitos)
function unformatCpf(value: string): string {
  if (!value) return ''
  return value.replace(/\D/g, '')
}

// Bloqueia entrada de caracteres não numéricos
const handleKeypress = (e: KeyboardEvent) => {
  const charCode = (e.which) ? e.which : e.keyCode
  if (charCode > 31 && (charCode < 48 || charCode > 57)) {
    e.preventDefault()
  }
}

// Manipula input do usuário (formata automaticamente)
const handleInput = (e: Event) => {
  isUserTyping.value = true
  const target = e.target as HTMLInputElement
  const value = target.value
  
  // Remove formatação
  const unformatted = unformatCpf(value)
  
  // Aplica formatação
  formattedValue.value = formatCpf(unformatted)
  
  // Emite valor sem formatação (apenas dígitos)
  emit('update:value', unformatted || null)
  emit('change', unformatted || null)
  
  // Reset flag após processamento
  setTimeout(() => { isUserTyping.value = false }, 0)
}

// Formata o valor ao perder o foco (garante formatação completa)
const handleBlur = () => {
  if (formattedValue.value) {
    formattedValue.value = formatCpf(unformatCpf(formattedValue.value))
  }
}

const wrapperClass = computed(() => {
  const base = '!rounded-xl'
  const light = props.theme !== 'dark' ? 'field-input-light !bg-white' : ''
  return [base, light].filter(Boolean).join(' ')
})

const inputStyle = computed(() => {
  const mw = typeof props.minWidth === 'number' ? props.minWidth + 'px' : props.minWidth
  return { minWidth: mw }
})
</script>

