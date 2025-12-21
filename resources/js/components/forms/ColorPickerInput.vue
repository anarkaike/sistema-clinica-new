<template>
  <div class="relative w-full">
    <input
      type="color"
      v-model="local"
      ref="colorInput"
      class="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
    />
    <div
      class="w-10 h-10 border border-neutral-200 rounded-lg cursor-pointer hover:bg-neutral-50 dark:border-slate-800 dark:hover:bg-neutral-900 transition-colors"
      :style="{ backgroundColor: local || '#000000' }"
      @click="openColorPicker"
    />
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  modelValue: { type: String, default: '' }
})

const emit = defineEmits(['update:modelValue'])

const colorInput = ref(null)
const local = ref(props.modelValue || '#000000')

const openColorPicker = () => {
  colorInput.value?.click()
}

watch(() => props.modelValue, (v) => {
  if (v) {
    local.value = normalizeHex(v)
  }
})

watch(local, (v) => {
  emit('update:modelValue', normalizeHex(v))
})

function normalizeHex(v) {
  const s = String(v || '').trim()
  if (/^#([0-9a-fA-F]{6})$/.test(s)) {
    return s.toUpperCase()
  }
  if (/^#([0-9a-fA-F]{3})$/.test(s)) {
    return `#${s[1]}${s[1]}${s[2]}${s[2]}${s[3]}${s[3]}`.toUpperCase()
  }
  return s || '#000000'
}
</script>

