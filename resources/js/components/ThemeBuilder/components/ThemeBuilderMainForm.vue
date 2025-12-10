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
      </div>
    </Card>
</template>
<script setup lang="ts">
const activeTheme = defineModel('activeTheme', {
  type: String,
  required: true,
});
const configs = defineModel('configs', {
  type: Object,
  required: true,
});
</script>
