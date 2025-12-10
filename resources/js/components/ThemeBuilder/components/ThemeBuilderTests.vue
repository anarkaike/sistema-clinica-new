<template>
  <div>

    <a-tabs v-model:activeKey="screenForm.activeAppearance">
      <a-tab-pane v-for="(appearance, key) in appearancies" :key="key" :tab="appearance">
        <a-tabs tab-position="left" v-model:activeKey="activeColorKey" :tabBarGutter="0" size="small">
          <a-tab-pane v-for="color in colorTabs" :key="color.key">

            <template #tab>
              <div class="block !w-[100px] px-4 py-1.5 rounded-md font-medium text-right !-my-[7px] !-mx-[20px]" :style="{ backgroundColor: color.valor, color: '#000' }">
                {{ color.label }}
              </div>
            </template>

            <div class="-ml-[12px]">
              <SessionHeader 
                :title="`Cor <b>'${color.label}'</b> com aparência <b>'${appearance}'</b>`" 
                :subtitle="`Testes de visualização de componentes do tema`"
              />

              <div class="flex gap-2">
                <GlobalButtonNew :color="color"   :appearance="appearance" label="Botão Solid"     icon="Bolt" :label="color"  />
                <GlobalButtonNew :color="color"   :appearance="appearance" label="Botão Outline"   icon="Bolt" onlyicon />
                <CardColorNew    :variant="color" :appearance="appearance" title="Titulo do Card"  subtitle="Subtitulo do Card">
                  Conteudo do Card<br />
                  Outro Conteudo do Card<br />
                  Conteudo do Card<br />
                  Outro Conteudo do Card
                </CardColorNew>
              </div>

              <div v-if="1!==1" class="rounded-md border !mt-10" :style="{ backgroundColor: currentColor?.valor || '#ffffff' }">
                <div class="flex items-center justify-between">
                  <div class="font-semibold">{{ currentColor?.label }}</div>
                  <div class="text-xs">{{ currentColor?.tonalidade }} • {{ currentColor?.valor }}</div>
                </div>
              </div>
            </div>

          </a-tab-pane>
        </a-tabs>
      </a-tab-pane>
    </a-tabs>
  </div>
</template>
<script setup>
import { ref, computed } from 'vue'
import SessionHeader from '@components/layout/SessionHeader.vue'
import GlobalButtonNew from './NewComponents/GlobalButtonNew.vue'
import CardColorNew from './NewComponents/CardNew.vue'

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
