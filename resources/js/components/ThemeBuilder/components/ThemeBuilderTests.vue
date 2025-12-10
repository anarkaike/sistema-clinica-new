<template>
  <div>
    <a-tabs v-model:activeKey="screenForm.activeAppearance">
      <a-tab-pane v-for="(appearance, key) in appearancies" :key="appearance" :tab="appearance">
        <a-tabs tab-position="left" v-model:activeKey="screenForm.activeColor" :tabBarGutter="0" size="small">
          <a-tab-pane v-for="color in colorTabs" :key="color.key">

            <template #tab>
              <div class="block !w-[100px] px-4 py-1.5 rounded-md font-medium text-right !-my-[7px] !-mx-[20px]" :style="{ backgroundColor: color.valor, color: '#000' }">
                {{ color.label }}
              </div>
            </template>

            <div class="-ml-[12px]">
              <ComponentExamples v-model:screenForm="screenForm" v-model:configs="configs" v-model:subconfigs="subconfigs" />
            </div>

          </a-tab-pane>
        </a-tabs>
      </a-tab-pane>
    </a-tabs>
  </div>
</template>
<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import ComponentExamples from './Components2/ComponentExamples.vue'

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
onMounted(() => { if (!screenForm.value?.activeColor) screenForm.value.activeColor = colorTabs.value[0]?.key || 'red' })
watch(() => screenForm.value?.activeColor, () => { const idx = colorTabs.value.findIndex(x => x.key === screenForm.value?.activeColor); const c = idx >= 0 ? colorTabs.value[idx] : null; if (c) { screenForm.value.activeColorData = c; screenForm.value.activeColorIndex = idx } })
onMounted(() => { const idx = colorTabs.value.findIndex(x => x.key === (screenForm.value?.activeColor || colorTabs.value[0]?.key)); const c = idx >= 0 ? colorTabs.value[idx] : colorTabs.value[0]; if (c) { screenForm.value.activeColorData = c; screenForm.value.activeColorIndex = idx >= 0 ? idx : 0 } })

const ensureConfigsPath = () => {
  if (typeof configs.value === 'string') {
    try { configs.value = JSON.parse(configs.value || '{}') } catch { configs.value = {} }
  }
  if (!configs.value || typeof configs.value !== 'object') configs.value = {}
  const colorKey = screenForm.value?.activeColor || (colorTabs.value[0]?.key || 'red')
  const appearanceKey = screenForm.value?.activeAppearance || (appearancies[0] || 'solid')
  if (!configs.value[colorKey]) configs.value[colorKey] = {}
  if (!configs.value[colorKey][appearanceKey]) configs.value[colorKey][appearanceKey] = {}
  return { colorKey, appearanceKey }
}

const subconfigs = computed({
  get() {
    const { colorKey, appearanceKey } = ensureConfigsPath()
    return configs.value[colorKey][appearanceKey]
  },
  set(val) {
    const { colorKey, appearanceKey } = ensureConfigsPath()
    configs.value[colorKey][appearanceKey] = val || {}
  }
})
</script>
