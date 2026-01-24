<template>
  <a-input
    :id="id"
    :value="formattedValue"
    :placeholder="placeholder"
    :disabled="disabled"
    :class="[wrapperClass, inputClass]"
    :style="inputStyle"
    @input="handleInput"
    @blur="handleBlur"
    @keypress="handleKeypress"
    :maxlength="10"
  />
</template>

<script setup lang="ts">
import { computed, watch, ref } from 'vue'
import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'

dayjs.extend(customParseFormat)

const props = defineProps({
  value: { type: String, default: null },
  placeholder: { type: String, default: 'DD/MM/AAAA' },
  disabled: { type: Boolean, default: false },
  theme: { type: String, default: 'light' },
  inputClass: { type: String, default: '' },
  minWidth: { type: [String, Number], default: undefined },
  id: { type: String, default: '' }
})

const emit = defineEmits(['update:value', 'change'])

const formattedValue = ref('')
const isUserTyping = ref(false)

const wrapperClass = computed(() => {
  const base = '!rounded-xl'
  const light = props.theme !== 'dark' ? 'field-input-light !bg-white' : ''
  return [base, light].filter(Boolean).join(' ')
})

const inputStyle = computed(() => {
  const mw = typeof props.minWidth === 'number' ? props.minWidth + 'px' : props.minWidth
  return { minWidth: mw }
})

watch(() => props.value, (newValue) => {
  if (isUserTyping.value) return
  
  if (!newValue) {
    formattedValue.value = ''
    return
  }
  
  // Assume newValue is YYYY-MM-DD
  const d = dayjs(newValue, 'YYYY-MM-DD', true)
  if (d.isValid()) {
    formattedValue.value = d.format('DD/MM/YYYY')
  } else {
    // If it matches DD/MM/YYYY, use it?
    // Safer to just clear if invalid ISO date
    formattedValue.value = ''
  }
}, { immediate: true })

const handleKeypress = (e: KeyboardEvent) => {
  const charCode = (e.which) ? e.which : e.keyCode
  if (charCode > 31 && (charCode < 48 || charCode > 57)) {
    e.preventDefault()
  }
}

const handleInput = (e: Event) => {
  isUserTyping.value = true
  const target = e.target as HTMLInputElement
  let v = target.value.replace(/\D/g, '')
  
  if (v.length > 8) v = v.slice(0, 8)
  
  if (v.length > 4) {
    v = `${v.slice(0, 2)}/${v.slice(2, 4)}/${v.slice(4)}`
  } else if (v.length > 2) {
    v = `${v.slice(0, 2)}/${v.slice(2)}`
  }
  
  formattedValue.value = v
  
  if (v.length === 10) {
    const d = dayjs(v, 'DD/MM/YYYY', true)
    if (d.isValid()) {
      const iso = d.format('YYYY-MM-DD')
      emit('update:value', iso)
      emit('change', iso)
    } else {
      // Invalid date logic
      emit('update:value', null)
      emit('change', null)
    }
  } else {
    emit('update:value', null)
    emit('change', null)
  }
}

const handleBlur = () => {
  isUserTyping.value = false
}
</script>
