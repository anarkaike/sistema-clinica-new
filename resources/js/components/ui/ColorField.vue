<template>
  <div class="relative w-full gap-3 flex items-center">
    <label :style="{color: local}" class="min-w-[calc(100%/2)] text-sm font-medium text-right">{{ label }}</label>
    <input type="color" v-model="local" ref="colorInput" class="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
    <a-button :style="{ backgroundColor: local, color: readableText(local) }" class="w-auto h-9 !px-10" @click="openColorPicker">
      {{ local }}
    </a-button>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'
const props = defineProps({ modelValue: { type: String, default: '' }, label: { type: String, default: '' } })
const emit = defineEmits(['update:modelValue'])

const colorInput = ref(null)

const openColorPicker = () => {
  colorInput.value.click()
}
const local = ref(props.modelValue || '#000000')
watch(() => props.modelValue, (v) => { if (v) local.value = v })
watch(local, (v) => emit('update:modelValue', normalizeHex(v)))
function normalizeHex(v){
  const s = String(v || '').trim()
  if (/^#([0-9a-fA-F]{6})$/.test(s)) return s.toUpperCase()
  if (/^#([0-9a-fA-F]{3})$/.test(s)) return `#${s[1]}${s[1]}${s[2]}${s[2]}${s[3]}${s[3]}`.toUpperCase()
  return s
}
function readableText(hex){
  try {
    const h = hex.replace('#','')
    const v = h.length === 3 ? h.split('').map(x=>x+x).join('') : h
    const r=parseInt(v.slice(0,2),16), g=parseInt(v.slice(2,4),16), b=parseInt(v.slice(4,6),16)
    const lum=(0.2126*r+0.7152*g+0.0722*b)/255
    return lum>0.6 ? '#111827' : '#ffffff'
  } catch { return '#ffffff' }
}
</script>
