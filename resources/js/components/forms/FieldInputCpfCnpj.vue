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
  const unformatted = unformat(stringValue)
  if (unformat(formattedValue.value) !== unformatted) {
    formattedValue.value = format(unformatted)
  }
}, { immediate: true })

function format(value: string): string {
  if (!value) return ''
  const digitsOnly = value.replace(/\D/g, '')

  if (digitsOnly.length <= 11) {
    // CPF
    const limited = digitsOnly.slice(0, 11)
    if (limited.length <= 3) return limited
    if (limited.length <= 6) return `${limited.slice(0, 3)}.${limited.slice(3)}`
    if (limited.length <= 9) return `${limited.slice(0, 3)}.${limited.slice(3, 6)}.${limited.slice(6)}`
    return `${limited.slice(0, 3)}.${limited.slice(3, 6)}.${limited.slice(6, 9)}-${limited.slice(9, 11)}`
  } else {
    // CNPJ
    const limited = digitsOnly.slice(0, 14)
    if (limited.length <= 2) return limited
    if (limited.length <= 5) return `${limited.slice(0, 2)}.${limited.slice(2)}`
    if (limited.length <= 8) return `${limited.slice(0, 2)}.${limited.slice(2, 5)}.${limited.slice(5)}`
    if (limited.length <= 12) return `${limited.slice(0, 2)}.${limited.slice(2, 5)}.${limited.slice(5, 8)}/${limited.slice(8)}`
    return `${limited.slice(0, 2)}.${limited.slice(2, 5)}.${limited.slice(5, 8)}/${limited.slice(8, 12)}-${limited.slice(12, 14)}`
  }
}

function unformat(value: string): string {
  if (!value) return ''
  return value.replace(/\D/g, '')
}

const handleInput = (e: Event) => {
  isUserTyping.value = true
  const target = e.target as HTMLInputElement
  const unformatted = unformat(target.value)
  formattedValue.value = format(unformatted)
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
