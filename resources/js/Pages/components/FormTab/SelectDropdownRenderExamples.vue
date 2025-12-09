<template>
  <Card title="Select dropdownRender" subtitle="Dropdown customizado" headerIcon="ListPlus">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="space-y-2">
        <div class="text-sm">Dropdown com ação extra</div>
        <a-select v-model:value="v1" :options="opts" style="width: 100%">
          <template #dropdownRender="{ menu }">
            <div>
              <div>{{ menu }}</div>
              <div class="p-2 border-t flex items-center gap-2">
                <a-input v-model:value="newLabel" placeholder="Novo item" />
                <a-button type="primary" @click="addItem">Adicionar</a-button>
              </div>
            </div>
          </template>
        </a-select>
      </div>
      <div class="space-y-2">
        <div class="text-sm">Dropdown com conteúdo informativo</div>
        <a-select v-model:value="v2" :options="opts" style="width: 100%">
          <template #dropdownRender="{ menu }">
            <div>
              <div class="px-2 py-1 text-xs text-neutral-500">Selecione um item</div>
              <div>{{ menu }}</div>
              <div class="px-2 py-1 text-xs text-neutral-400">Fim do menu</div>
            </div>
          </template>
        </a-select>
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref } from 'vue'
import Card from '@components/ui/Card.vue'
const opts = ref([ { label: 'Alpha', value: 'a' }, { label: 'Beta', value: 'b' } ])
const v1 = ref(null)
const v2 = ref(null)
const newLabel = ref('')
function addItem(){
  if (!newLabel.value) return
  const v = newLabel.value.toLowerCase().replace(/\s+/g,'-')
  opts.value = [ ...opts.value, { label: newLabel.value, value: v } ]
  newLabel.value = ''
}
</script>
