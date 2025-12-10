<template>
  <div class="grid grid-cols-6">
    <div class="col-span-1">
      Fundo:
      <input type="color" v-model="subconfigs.bg" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
    <div class="col-span-1">
      Texto:
      <input type="color" v-model="subconfigs.text" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
    <div class="col-span-1">
      Borda:
      <input type="color" v-model="subconfigs.border" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
    <div class="col-span-1">
      Sombra:
      <input type="color" v-model="subconfigs.shadow" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>

    <div class="grid-cols-2 col-span-2 row-span-2">
      <GradientPicker v-model:gradient="subconfigs" />
    </div>
    
    <div class="col-span-1">
      Título:
      <input type="color" v-model="subconfigs.title" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
    <div class="col-span-1">
      Sub Titulo:
      <input type="color" v-model="subconfigs.subtitle" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
    <div class="col-span-1">
      Icone Principal:
      <input type="color" v-model="subconfigs.icon" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
    <div class="col-span-1">
      Destaque:
      <input type="color" v-model="subconfigs.emphasis" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
  </div>
</template>

<script setup>
import GradientPicker from './GradientPicker.vue'

defineOptions({ inheritAttrs: false })

const subconfigs = defineModel('subconfigs', { 
  type: Object,
  default: () => ({
    bg: '#CCCCCC',
    title: '#000000',
    subtitle: '#000000',
    icon: '#000000',
    gradient: [
      { color: '#CCCCCC', position: 0 },
      { color: '#FFFFFF', position: 100 }
    ],
    gradientAngle: 0,
    border: '#000000',
    text: '#000000'
  })
 })
</script>
