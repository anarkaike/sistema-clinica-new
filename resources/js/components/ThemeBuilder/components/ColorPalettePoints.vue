<template>
  <div class="grid grid-cols-6">
    <div class="col-span-1">
      Fundo:
      <input type="color" v-model="colorPoints.bg" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
    <div class="col-span-1">
      Texto:
      <input type="color" v-model="colorPoints.text" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
    <div class="col-span-1">
      Borda:
      <input type="color" v-model="colorPoints.border" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
    <div class="grid-cols-3 col-span-3 row-span-2">
      <GradientPicker v-model:gradient="colorPoints.gradient" />
    </div>
    <div class="col-span-1">
      Título:
      <input type="color" v-model="colorPoints.text" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
    <div class="col-span-1">
      Sub Titulo:
      <input type="color" v-model="colorPoints.bg" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
    <div class="col-span-1">
      Icone Principal:
      <input type="color" v-model="colorPoints.border" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
  </div>
</template>

<script setup>
import { ref, watch, onMounted } from 'vue'
import GradientPicker from './GradientPicker.vue'
defineOptions({ inheritAttrs: false })
const screenForm = defineModel('screenForm', {
  type: Object,
  default: () => ({
    activeJson: 'partial',
    activeTheme: 'light',
    activeAppearance: 'solid'
  })
})
const configs = defineModel('configs', { type: Object })
const subconfigs = defineModel('subconfigs', { type: Object })
const colorPoints = ref({
  bg: '',
  gradient: [
    { color: '', position: 0 },
    { color: '', position: 50 },
    { color: '', position: 100 }
  ],
  gradientAngle: 0,
  border: '',
  text: ''
})


// const colorPoints = ref({ ...defaultColorPoints })

// const parseConfigs = (val) => {
//   if (typeof val === 'string') {
//     try { return JSON.parse(val || '{}') } catch { return {} }
//   }
//   return (val && typeof val === 'object') ? val : {}
// }

// const normalize = (obj) => ({ ...defaultColorPoints, ...(obj || {}) })
// let updatingFromConfigs = false
// let updatingFromColorPoints = false

// const applyFromConfigsOnce = () => {
//   const next = normalize(parseConfigs(configs.value))
//   const currStr = JSON.stringify(colorPoints.value)
//   const nextStr = JSON.stringify(next)
//   if (currStr !== nextStr) colorPoints.value = JSON.parse(nextStr)
// }

// onMounted(() => { applyFromConfigsOnce() })

// watch(configs, () => {
//   if (updatingFromColorPoints) return
//   const next = normalize(parseConfigs(configs.value))
//   const currStr = JSON.stringify(colorPoints.value)
//   const nextStr = JSON.stringify(next)
//   if (currStr !== nextStr) {
//     updatingFromConfigs = true
//     colorPoints.value = JSON.parse(nextStr)
//     updatingFromConfigs = false
//   }
// }, { deep: true })

// watch(colorPoints, (v) => {
//   if (updatingFromConfigs) return
//   const newStr = JSON.stringify(v)
//   const prevStr = typeof configs.value === 'string' ? (configs.value || '') : JSON.stringify(configs.value || {})
//   if (prevStr === newStr) return
//   updatingFromColorPoints = true
//   if (typeof configs.value === 'string') {
//     configs.value = newStr
//   } else {
//     configs.value = JSON.parse(newStr)
//   }
//   updatingFromColorPoints = false
// }, { deep: true })
// defineExpose({ colorPoints })
</script>
