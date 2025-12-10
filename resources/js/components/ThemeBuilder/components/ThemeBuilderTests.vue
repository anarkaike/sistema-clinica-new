<template>
  <div>
    <SessionHeader title="Testes de Componentes" />


    <a-tabs v-model:activeKey="screenForm.activeAppearance">
      <a-tab-pane v-for="(appearance, key) in appearancies" :key="key" :tab="appearance">
        <div class="grid grid-cols-5 gap-4">
          <div class="col-span-1">
            <a-tabs tab-position="left" v-model:activeKey="activeColorKey" :tabBarGutter="0" size="small">
              <a-tab-pane v-for="c in colorTabs" :key="c.key">
                <template #tab>
                  <div class="block w-full px-4 py-1.5 rounded-md font-medium text-right !m-0" :style="{ backgroundColor: c.valor, color: '#000' }">{{ c.label }}</div>
                </template>
              </a-tab-pane>
            </a-tabs>
          </div>
          <div class="col-span-4">
            <div class="p-4 rounded-md border" :style="{ backgroundColor: currentColor?.valor || '#ffffff' }">
              <div class="flex items-center justify-between">
                <div class="font-semibold">{{ currentColor?.label }}</div>
                <div class="text-xs">{{ currentColor?.tonalidade }} • {{ currentColor?.valor }}</div>
              </div>
            </div>
          </div>
        </div>
      </a-tab-pane>
    </a-tabs>

    <br /><br /><br />

    <a-tabs v-model:activeKey="screenForm.activeTestes">
      <a-tab-pane key="buttons" tab="Botões"> 
        <div class="h-[calc(100vh-700px)] overflow-y-auto">
          <Buttons v-model:screenForm="screenForm" v-model:configs="configs" />
        </div>
      </a-tab-pane>
      <a-tab-pane key="cards" tab="Cards">
        <div class="h-[calc(100vh-700px)] overflow-y-auto">
          <Cards v-model:screenForm="screenForm" v-model:configs="configs" />
        </div>
      </a-tab-pane>
    </a-tabs>
  </div>
</template>
<script setup>
import { ref, computed } from 'vue'
import Buttons from './ButtonsTab/Buttons.vue'
import Cards from './CardsTab/Cards.vue'
import SessionHeader from '@components/layout/SessionHeader.vue'
const screenForm = defineModel('screenForm', {
  type: Object,
  required: true,
});
const configs = defineModel('configs', {
  type: [String, Object],
  required: true,
});
const appearancies = ['solid', 'outline', 'soft', 'ghost']
const colorTabs = ref([
  { key: 'red', label: 'Red', tonalidade: 300, valor: '#fca5a5' },
  { key: 'orange', label: 'Orange', tonalidade: 300, valor: '#fdba74' },
  { key: 'amber', label: 'Amber', tonalidade: 300, valor: '#fcd34d' },
  { key: 'yellow', label: 'Yellow', tonalidade: 300, valor: '#fde047' },
  { key: 'lime', label: 'Lime', tonalidade: 300, valor: '#bef264' },
  { key: 'green', label: 'Green', tonalidade: 300, valor: '#86efac' },
  { key: 'emerald', label: 'Emerald', tonalidade: 300, valor: '#6ee7b7' },
  { key: 'teal', label: 'Teal', tonalidade: 300, valor: '#5eead4' },
  { key: 'cyan', label: 'Cyan', tonalidade: 300, valor: '#67e8f9' },
  { key: 'sky', label: 'Sky', tonalidade: 300, valor: '#7dd3fc' },
  { key: 'blue', label: 'Blue', tonalidade: 300, valor: '#93c5fd' },
  { key: 'indigo', label: 'Indigo', tonalidade: 300, valor: '#a5b4fc' },
  { key: 'violet', label: 'Violet', tonalidade: 300, valor: '#c4b5fd' },
  { key: 'purple', label: 'Purple', tonalidade: 300, valor: '#d8b4fe' },
  { key: 'fuchsia', label: 'Fuchsia', tonalidade: 300, valor: '#f0abfc' },
  { key: 'pink', label: 'Pink', tonalidade: 300, valor: '#f9a8d4' },
  { key: 'rose', label: 'Rose', tonalidade: 300, valor: '#fda4af' },
  { key: 'slate', label: 'Slate', tonalidade: 300, valor: '#cbd5e1' },
  { key: 'gray', label: 'Gray', tonalidade: 300, valor: '#d1d5db' },
  { key: 'zinc', label: 'Zinc', tonalidade: 300, valor: '#d4d4d8' },
  { key: 'neutral', label: 'Neutral', tonalidade: 300, valor: '#d4d4d4' },
  { key: 'stone', label: 'Stone', tonalidade: 300, valor: '#d6d3d1' }
])
const activeColorKey = ref(colorTabs.value[0]?.key || 'red')
const currentColor = computed(() => colorTabs.value.find(c => c.key === activeColorKey.value))
</script>
<style scoped>
.ant-tabs-left > .ant-tabs-nav .ant-tabs-tab {
  padding: 0 !important;
  margin: 0.667px 0 !important;
}
.ant-tabs-left > .ant-tabs-nav {
  padding: 0 !important;
}
.ant-tabs-left > .ant-tabs-nav .ant-tabs-tab-btn {
  display: block;
  width: 100%;
  padding: 0 !important;
}
.ant-tabs-left > .ant-tabs-nav .ant-tabs-nav-list {
  gap: 0 !important;
}
</style>
