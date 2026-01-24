<template>
  <a-popover trigger="click" v-model:open="isOpen" placement="bottomLeft">
    <template #content>
      <div style="width: 300px">
        <a-calendar :fullscreen="false" :value="calendarValue" @change="onCalendarChange" />
      </div>
    </template>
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
    >
      <template #suffix>
        <Icon name="Calendar" class="w-4 h-4 text-neutral-400" />
      </template>
    </a-input>
  </a-popover>
</template>

<script setup lang="ts">
import { computed, watch, ref } from 'vue'
import dayjs, { Dayjs } from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'
import Icon from '../ui/Icon.vue'

dayjs.extend(customParseFormat)

const props = defineProps({
  value: { type: String, default: null },
  placeholder: { type: String, default: '00/00/0000' },
  disabled: { type: Boolean, default: false },
  theme: { type: String, default: 'light' },
  inputClass: { type: String, default: '' },
  minWidth: { type: [String, Number], default: undefined },
  id: { type: String, default: '' }
})

const emit = defineEmits(['update:value', 'change'])

const formattedValue = ref('')
const isUserTyping = ref(false)
const isOpen = ref(false)
const calendarValue = ref<Dayjs>(dayjs())

const wrapperClass = computed(() => {
  const base = '!rounded-xl'
  const light = props.theme !== 'dark' ? 'field-input-light !bg-white' : ''
  return [base, light].filter(Boolean).join(' ')
})

const inputStyle = computed(() => {
  const mw = typeof props.minWidth === 'number' ? props.minWidth + 'px' : props.minWidth
  return { minWidth: mw }
})

// Sync from prop to internal state
watch(() => props.value, (newValue) => {
  if (isUserTyping.value) return
  
  if (!newValue) {
    formattedValue.value = ''
    return
  }
  
  const d = dayjs(newValue, 'YYYY-MM-DD', true)
  if (d.isValid()) {
    formattedValue.value = d.format('DD/MM/YYYY')
    calendarValue.value = d
  } else {
    formattedValue.value = ''
  }
}, { immediate: true })

// Sync from calendar selection
const onCalendarChange = (date: Dayjs) => {
  if (date && date.isValid()) {
    calendarValue.value = date
    const iso = date.format('YYYY-MM-DD')
    formattedValue.value = date.format('DD/MM/YYYY')
    emit('update:value', iso)
    emit('change', iso)
    isOpen.value = false
  }
}

const handleKeypress = (e: KeyboardEvent) => {
  const charCode = (e.which) ? e.which : e.keyCode
  if (charCode > 31 && (charCode < 48 || charCode > 57)) {
    e.preventDefault()
  }
}

const handleInput = (e: Event) => {
  isUserTyping.value = true
  const target = e.target as HTMLInputElement
  
  // Force removal of non-digits immediately
  const inputVal = target.value
  let v = inputVal.replace(/\D/g, '')
  
  // If value had non-digits, force update immediately to visual input
  if (inputVal !== v) {
     target.value = v
  }
  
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
      calendarValue.value = d
      emit('update:value', iso)
      emit('change', iso)
    } else {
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
