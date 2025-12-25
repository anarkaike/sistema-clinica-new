<template>
  <a-input
    :value="formattedValue"
    :placeholder="placeholder"
    :disabled="disabled"
    :class="[wrapperClass, inputClass]"
    :style="inputStyle"
    @input="handleInput"
    maxlength="18"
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

const formattedValue = ref<string>('')
const isUserTyping = ref(false)

watch(() => props.value, (newValue) => {
  if (isUserTyping.value) return;
  const stringValue = newValue === null || newValue === undefined ? '' : String(newValue)
  const unformatted = unformatCnpj(stringValue)
  if (unformatCnpj(formattedValue.value) !== unformatted) {
    formattedValue.value = formatCnpj(unformatted)
  }
}, { immediate: true })

function formatCnpj(value: string): string {
  if (!value) return ''
  const digitsOnly = value.replace(/\D/g, '').slice(0, 14)
  if (digitsOnly.length <= 2) return digitsOnly
  if (digitsOnly.length <= 5) return `${digitsOnly.slice(0, 2)}.${digitsOnly.slice(2)}`
  if (digitsOnly.length <= 8) return `${digitsOnly.slice(0, 2)}.${digitsOnly.slice(2, 5)}.${digitsOnly.slice(5)}`
  if (digitsOnly.length <= 12) return `${digitsOnly.slice(0, 2)}.${digitsOnly.slice(2, 5)}.${digitsOnly.slice(5, 8)}/${digitsOnly.slice(8)}`
  return `${digitsOnly.slice(0, 2)}.${digitsOnly.slice(2, 5)}.${digitsOnly.slice(5, 8)}/${digitsOnly.slice(8, 12)}-${digitsOnly.slice(12, 14)}`
}

function unformatCnpj(value: string): string {
  if (!value) return ''
  return value.replace(/\D/g, '')
}

const handleInput = (e: Event) => {
  isUserTyping.value = true
  const target = e.target as HTMLInputElement
  const unformatted = unformatCnpj(target.value)
  formattedValue.value = formatCnpj(unformatted)
  emit('update:value', unformatted || null)
  emit('change', unformatted || null)
  setTimeout(() => { isUserTyping.value = false }, 0)
}

const wrapperClass = computed(() => {
  const base = '!rounded-xl'
  const light = props.theme !== 'dark' ? 'field-input-light !bg-white' : ''
  return [base, light].filter(Boolean).join(' ')
})

const inputStyle = computed(() => {
  const mw = typeof props.minWidth === 'number' ? `${props.minWidth}px` : props.minWidth
  return { minWidth: mw }
})
</script>
