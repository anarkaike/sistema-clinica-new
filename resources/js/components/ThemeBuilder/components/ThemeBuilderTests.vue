<template>
  <div>
    <a-tabs v-model:activeKey="activeAppearanceKey">
      <a-tab-pane v-for="(appearance, key) in appearancies" :key="appearance" :tab="appearanceLabel(appearance)">
        <a-tabs tab-position="left" v-model:activeKey="activeColorKey" :tabBarGutter="0" size="small">
          <a-tab-pane v-for="color in colorTabs" :key="color.key">

            <template #tab>
              <div 
                class="block !w-[120px] px-4 py-0.5 rounded-md font-medium text-right !-my-[7px] !-ml-[25px] pr-2 !-mr-[15px] color-tab-label transition-opacity"
                :class="{ 'is-active': color.key === activeColorKey }"
                :style="{ backgroundColor: color.valor, color: '#000' }"
              >
                {{ color.label }}
              </div>
            </template>

            <div class="-ml-[12px]" ref="previewScopeEl">
              <ComponentExamples v-model:screenForm="screenForm" v-model:configs="configs" v-model:subconfigs="subconfigs" />
            </div>

          </a-tab-pane>
        </a-tabs>
      </a-tab-pane>
    </a-tabs>
  </div>
</template>
<script setup lang="ts">
import { ref, computed, onMounted, watch } from 'vue'
import { pickActive, toCssVarsAll, applyCssVars } from '../../../utils/themeEngine'
import ComponentExamples from './Components2/ComponentExamples.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const screenForm = defineModel('screenForm', {
  type: Object,
  required: true,
});
const configs = defineModel('configs', {
  type: [String, Object],
  required: true,
});

const getCfgObj = () => {
  const hasValue = typeof configs?.value !== 'undefined'
  if (hasValue && typeof configs.value === 'string') {
    try { configs.value = JSON.parse(configs.value || '{}') } catch { configs.value = {} }
  }
  return hasValue ? configs.value : configs
}
const sf = () => (typeof screenForm?.value !== 'undefined' ? screenForm.value : screenForm)
const defaultPreset = () => ({
  bg: '#CCCCCC',
  title: '#000000',
  subtitle: '#000000',
  icon: '#000000',
  gradient: [ { color: '#CCCCCC', position: 0 }, { color: '#FFFFFF', position: 100 } ],
  gradientAngle: 0,
  border: '#000000',
  text: '#000000'
})
const ensureColorMainPath = () => {
  const obj = getCfgObj()
  const themeKey = sf()?.activeTheme || 'light'
  const colorKey = sf()?.activeColor || 'red'
  if (!obj[themeKey]) obj[themeKey] = {}
  if (!obj[themeKey].colors) obj[themeKey].colors = {}
  if (!obj[themeKey].colors[colorKey]) obj[themeKey].colors[colorKey] = {}
  const cm = obj[themeKey].colors[colorKey].colorMain
  if (!cm || typeof cm !== 'object') {
    obj[themeKey].colors[colorKey].colorMain = { default: defaultPreset(), header: defaultPreset(), footer: defaultPreset() }
  } else {
    const rootKeys = ['bg','title','subtitle','icon','gradient','gradientAngle','border','text']
    const hasRoot = rootKeys.some(k => k in cm)
    if (hasRoot) {
      const next = { ...(cm.default || defaultPreset()) }
      rootKeys.forEach(k => { if (k in cm) next[k] = cm[k] })
      cm.default = next
      rootKeys.forEach(k => { if (k in cm) delete cm[k] })
    }
    if (!cm.header) cm.header = defaultPreset()
    if (!cm.footer) cm.footer = defaultPreset()
  }
}

const subconfigs = computed({
  get() {
    ensureColorMainPath()
    const obj = getCfgObj()
    const themeKey = sf()?.activeTheme || 'light'
    const colorKey = sf()?.activeColor || 'red'
    return (obj?.[themeKey]?.colors?.[colorKey]?.colorMain) || {}
  },
  set(value) {
    ensureColorMainPath()
    const obj = getCfgObj()
    const themeKey = sf()?.activeTheme || 'light'
    const colorKey = sf()?.activeColor || 'red'
    if (!obj[themeKey].colors[colorKey]) obj[themeKey].colors[colorKey] = {}
    obj[themeKey].colors[colorKey].colorMain = value || {}
  }
})


const appearancies = ['solid', 'outline', 'soft', 'ghost']
const appearanceLabel = (a) => ({
  solid: t('themeBuilder.appearances.solid'),
  outline: t('themeBuilder.appearances.outline'),
  soft: t('themeBuilder.appearances.soft'),
  ghost: t('themeBuilder.appearances.ghost')
}[a] || a)

const colorLabel = (k) => t(`appearance.colors.${k}`)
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
// subconfigs agora gerenciado em ColorPalettePoints via utils/theme

onMounted(() => { const s = sf(); if (!s?.activeColor) s.activeColor = colorTabs.value[0]?.key || 'red' })
watch(() => screenForm.value?.activeColor, () => {
  const idx = colorTabs.value.findIndex(x => x.key === screenForm.value?.activeColor)
  const c = idx >= 0 ? colorTabs.value[idx] : null
  if (c) { const c2 = { ...c, label: colorLabel(c.key) }; const s = sf(); s.activeColorData = c2; s.activeColorIndex = idx }
})
onMounted(() => {
  const s = sf()
  const idx = colorTabs.value.findIndex(x => x.key === (s?.activeColor || colorTabs.value[0]?.key))
  const c = idx >= 0 ? colorTabs.value[idx] : colorTabs.value[0]
  if (c) { const c2 = { ...c, label: colorLabel(c.key) }; s.activeColorData = c2; s.activeColorIndex = idx >= 0 ? idx : 0 }
})

const previewScopeEl = ref<HTMLElement | null>(null)
const applyScopeVars = () => {
  if (!previewScopeEl.value) return
  const themeKey = sf()?.activeTheme || 'light'
  const colorKey = sf()?.activeColor || colorTabs.value[0]?.key || 'red'
  const subKey = sf()?.activeSubKey || 'default'
  const res = pickActive(configs.value, themeKey, colorKey, subKey as any)
  const vars = toCssVarsAll(res.colorMain || {})
  applyCssVars((previewScopeEl.value as any), vars)
}

watch([() => configs.value, () => sf()?.activeTheme, () => sf()?.activeColor, () => sf()?.activeSubKey], () => { applyScopeVars() }, { deep: true })
onMounted(() => { applyScopeVars() })


const activeAppearanceKey = computed({
  get() { return (screenForm && screenForm.value && screenForm.value.activeAppearance) ? screenForm.value.activeAppearance : 'solid' },
  set(v) {
    const base = (screenForm && screenForm.value) ? screenForm.value : {}
    screenForm.value = { ...base, activeAppearance: v }
  }
})

const activeColorKey = computed({
  get() { return (screenForm && screenForm.value && screenForm.value.activeColor) ? screenForm.value.activeColor : (colorTabs.value[0]?.key || 'red') },
  set(v) {
    const base = (screenForm && screenForm.value) ? screenForm.value : {}
    screenForm.value = { ...base, activeColor: v }
  }
})

// JSON parcial é filtrado em ThemeBuilderJson.vue; as abas permanecem completas
</script>
<style scoped>
.color-tab-label { opacity: 0.4; transition: opacity 0.5s ease-in-out; }
.color-tab-label:hover { opacity: 0.7; }
.color-tab-label.is-active { opacity: 1; border-right: 2px solid #666 !important; border-left: 3px solid #CCC !important; }
.color-tab-label.is-active:hover { opacity: 1; }
</style>
