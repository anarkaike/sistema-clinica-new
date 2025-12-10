<template>
    <Card class="rounded-sm radius col-span-4 ">
      <div class="flex items-center gap-4">
        <div class="flex-1">
          Nome do Tema:
          <a-input v-model:value="configs[activeTheme].theme.name" />
        </div>
        <div class="flex-3">
          Descrição do Tema
          <a-input v-model:value="configs[activeTheme].theme.description" />
        </div>
        <div class="flex-1">
          Nome do Tema:
          <a-select v-model:value="configs[activeTheme].theme.status" class="w-full">
            <a-select-option :value="1">Ativo</a-select-option>
            <a-select-option :value="0">Inativo</a-select-option>
          </a-select>
        </div>
        <div class="flex-1">
          Cor Principal:
          <input type="color" v-model="configs[activeTheme].theme.color.primary" class="mt-1 w-[calc(100%-15px)] border rounded h-9 px-1 py-1 bg-white"/>
        </div>
        <div class="flex-1">
          Cor Secundária:
          <input type="color" v-model="configs[activeTheme].theme.color.secondary" class="mt-1 w-[calc(100%-15px)] border rounded h-9 px-1 py-1 bg-white"/>
        </div>
        <div class="flex-1">
          Cor Brilhante:
          <input type="color" v-model="configs[activeTheme].theme.color.bright" class="mt-1 w-[calc(100%-15px)] border rounded h-9 px-1 py-1 bg-white"/>
        </div>
        <div class="flex-1">
          Cor Brilhante:
          <input type="color" v-model="configs[activeTheme].theme.color.background" class="mt-1 w-[calc(100%-15px)] border rounded h-9 px-1 py-1 bg-white"/>
        </div>
      </div>
    </Card>
</template>
<script setup lang="ts">
import Card from '@components/ui/Card.vue'
const activeTheme = defineModel('activeTheme', {
  type: String,
  required: true,
});
const configs = defineModel('configs', {
  type: [String, Object],
  required: true,
});
</script>
