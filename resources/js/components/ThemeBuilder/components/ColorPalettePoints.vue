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
      <GradientPicker v-model:gradient="colorPoints" />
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
import { ref } from 'vue'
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
const configs = defineModel('configs', { type: [String, Object] })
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
defineExpose({ colorPoints })
</script>
