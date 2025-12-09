<template>
  <Card title="Playground Collapse" subtitle="Configure e visualize" headerIcon="Wrench">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div class="space-y-3">
        <a-switch v-model:checked="accordion" /><span class="ml-2 text-sm">accordion</span>
        <div class="mt-2">
          <a-switch v-model:checked="bordered" /><span class="ml-2 text-sm">bordered</span>
        </div>
        <a-input-number v-model:value="count" :min="1" :max="10" placeholder="painéis" />
        <a-select v-model:value="collapsibleMode" :options="collapsibleOptions" style="width: 200px" />
        <a-switch v-model:checked="useIcon" /><span class="ml-2 text-sm">expandIcon custom</span>
      </div>
      <div>
        <AntCollapseWrap v-model:activeKey="active" :accordion="accordion" :bordered="bordered" :expandIcon="useIcon ? ExpandIcon : null" :panels="panels" />
        <div class="mt-2 text-xs text-neutral-500">Ativos: {{ active }}</div>
        <div class="mt-2 flex gap-2">
          <a-button @click="openAll">Abrir todos</a-button>
          <a-button @click="closeAll">Fechar todos</a-button>
          <a-button @click="open23">Abrir 2 e 3</a-button>
        </div>
      </div>
    </div>
  </Card>
</template>

<script setup>
import { ref, computed } from 'vue'
import Card from '@components/ui/Card.vue'
import AntCollapseWrap from '@components/ui/AntCollapseWrap.vue'
const accordion = ref(false)
const bordered = ref(true)
const count = ref(3)
const collapsibleMode = ref('')
const collapsibleOptions = [ { label: 'default', value: '' }, { label: 'header', value: 'header' }, { label: 'disabled', value: 'disabled' } ]
const active = ref(['1'])
const panels = computed(() => Array.from({ length: count.value }).map((_, i) => ({ key: String(i+1), header: `Painel ${i+1}`, content: `Conteúdo ${i+1}`, collapsible: collapsibleMode.value || undefined })))
function openAll(){ active.value = panels.value.map(p => p.key) }
function closeAll(){ active.value = [] }
function open23(){ active.value = ['2','3'] }
const ExpandIcon = { props:['isActive'], template: '<span :style="{ display:\'inline-block\', transition:\'transform .2s\', transform: isActive ? \"rotate(90deg)\" : \"rotate(0)\" }">▶</span>' }
</script>
