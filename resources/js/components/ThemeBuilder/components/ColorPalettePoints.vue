<template>
  <div class="grid grid-cols-6">
    <div class="col-span-1">
      
      <ColorPalettePointsModify
        :baseColor="baseColorFromActive()"
        v-model:modifySettings="subconfigs.bgModifies"
        v-model:resultColor="subconfigs.bg"
        :label="t('theme.gradient.background')"
      />
      <input type="color" v-model="subconfigs.bg" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
    <div class="col-span-1">
      <ColorPalettePointsModify
        :baseColor="baseColorFromActive()"
        v-model:modifySettings="subconfigs.textModifies"
        v-model:resultColor="subconfigs.text"
        :label="t('themeBuilder.colorFields.text')"
      />
      <input type="color" v-model="subconfigs.text" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
    <div class="col-span-1">
      <ColorPalettePointsModify
        :baseColor="baseColorFromActive()"
        v-model:modifySettings="subconfigs.borderModifies"
        v-model:resultColor="subconfigs.border"
        :label="t('themeBuilder.colorFields.border')"
      />
      <input type="color" v-model="subconfigs.border" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
    <div class="col-span-1">
      <ColorPalettePointsModify
        :baseColor="baseColorFromActive()"
        v-model:modifySettings="subconfigs.shadowModifies"
        v-model:resultColor="subconfigs.shadow"
        :label="t('themeBuilder.colorFields.shadow')"
      />
      <input type="color" v-model="subconfigs.shadow" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>

    <div class="grid-cols-2 col-span-2 row-span-2">
      <GradientPicker v-model:gradient="subconfigs" />
    </div>
    
    <div class="col-span-1">
      <ColorPalettePointsModify
        :baseColor="baseColorFromActive()"
        v-model:modifySettings="subconfigs.titleModifies"
        v-model:resultColor="subconfigs.title"
        :label="t('themeBuilder.colorFields.title')"
      />
      <input type="color" v-model="subconfigs.title" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
    <div class="col-span-1">
      <ColorPalettePointsModify
        :baseColor="baseColorFromActive()"
        v-model:modifySettings="subconfigs.subtitleModifies"
        v-model:resultColor="subconfigs.subtitle"
        :label="t('themeBuilder.colorFields.subtitle')"
      />
      <input type="color" v-model="subconfigs.subtitle" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
    <div class="col-span-1">
      <ColorPalettePointsModify
        :baseColor="baseColorFromActive()"
        v-model:modifySettings="subconfigs.iconModifies"
        v-model:resultColor="subconfigs.icon"
        :label="t('themeBuilder.colorFields.icon')"
      />
      <input type="color" v-model="subconfigs.icon" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
    <div class="col-span-1">
      <ColorPalettePointsModify
        :baseColor="baseColorFromActive()"
        v-model:modifySettings="subconfigs.emphasisModifies"
        v-model:resultColor="subconfigs.emphasis"
        :label="t('themeBuilder.colorFields.emphasis')"
      />
      <input type="color" v-model="subconfigs.emphasis" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
  </div>
</template>

<script setup>
import { onMounted, watch, ref, nextTick } from 'vue'
import GradientPicker from './GradientPicker.vue'
import ColorPalettePointsModify from './ColorPalettePointsModify.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const visible = ref(false)
import { colorTabs } from '../../../utils/theme.js'
import { getBaseHex } from '../../../utils/paletteBase.ts'
import { lightenHex, darkenHex, saturateHex, desaturateHex } from '../../../utils/color.js'
import { getGlobalFieldMods } from '../../../utils/themeMods.ts'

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
    text: '#000000',
    shadow: '#000000',
    highlight: '#000000',
    bgModifies: [],
    textModifies: [],
    borderModifies: [],
    shadowModifies: [],
    titleModifies: [],
    subtitleModifies: [],
    iconModifies: [],
    emphasisModifies: []
  })
 })

const screenForm = defineModel('screenForm', { type: Object, required: true })
const configs = defineModel('configs', { type: [Object, String], required: true })

const getCfgObj = () => {
  const hasValue = typeof configs?.value !== 'undefined'
  if (hasValue && typeof configs.value === 'string') {
    try { configs.value = JSON.parse(configs.value || '{}') } catch { configs.value = {} }
  }
  return hasValue ? configs.value : configs
}

const defaultPreset = () => ({
  bg: '#CCCCCC', title: '#000000', subtitle: '#000000', icon: '#000000',
  gradient: [ { color: '#CCCCCC', position: 0 }, { color: '#FFFFFF', position: 100 } ],
  gradientAngle: 0, border: '#000000', text: '#000000', shadow: '#000000', highlight: '#000000',
  bgModifies: [], textModifies: [], borderModifies: [], shadowModifies: [], titleModifies: [], subtitleModifies: [], iconModifies: [], emphasisModifies: []
})

const ensureColorMainPath = () => {
  const obj = getCfgObj()
  const themeKey = screenForm.value?.activeTheme || 'light'
  const colorKey = screenForm.value?.activeColor || 'red'
  if (!obj[themeKey]) obj[themeKey] = {}
  if (!obj[themeKey].colors) obj[themeKey].colors = {}
  if (!obj[themeKey].colors[colorKey]) obj[themeKey].colors[colorKey] = {}
  const cm = obj[themeKey].colors[colorKey].colorMain
  if (!cm || typeof cm !== 'object') {
    obj[themeKey].colors[colorKey].colorMain = { default: defaultPreset(), header: defaultPreset(), footer: defaultPreset() }
  } else {
    const rootKeys = ['bg','title','subtitle','icon','gradient','gradientAngle','border','text','shadow','highlight']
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

const syncing = ref(false)
onMounted(() => {
  syncing.value = true
  ensureColorMainPath()
  const obj = getCfgObj()
  const themeKey = screenForm.value?.activeTheme || 'light'
  const colorKey = screenForm.value?.activeColor || 'red'
  const subKey = screenForm.value?.activeSubKey || 'default'
  const cur = obj?.[themeKey]?.colors?.[colorKey]?.colorMain?.[subKey]
  if (cur && typeof cur === 'object') Object.assign(subconfigs.value, { ...defaultPreset(), ...cur })
  ensureDefaultsFromActiveColor()
  commitSubconfigsToConfigs()
  syncing.value = false
})

watch(() => subconfigs.value, () => {
  if (syncing.value) return
  syncing.value = true
  ensureColorMainPath()
  const obj = getCfgObj()
  const themeKey = screenForm.value?.activeTheme || 'light'
  const colorKey = screenForm.value?.activeColor || 'red'
  const subKey = screenForm.value?.activeSubKey || 'default'
  if (!obj[themeKey].colors[colorKey]) obj[themeKey].colors[colorKey] = {}
  const safe = { ...subconfigs.value }
  if (safe.emphasis && !safe.highlight) safe.highlight = safe.emphasis
  obj[themeKey].colors[colorKey].colorMain[subKey] = safe
  nextTick(() => { syncing.value = false })
}, { deep: true })

watch(() => screenForm.value?.activeColor, () => {
  syncing.value = true
  ensureDefaultsFromActiveColor()
  commitSubconfigsToConfigs()
  syncing.value = false
})

function commitSubconfigsToConfigs(){
  const obj = getCfgObj()
  const themeKey = screenForm.value?.activeTheme || 'light'
  const colorKey = screenForm.value?.activeColor || 'red'
  const subKey = screenForm.value?.activeSubKey || 'default'
  if (!obj[themeKey]) obj[themeKey] = {}
  if (!obj[themeKey].colors) obj[themeKey].colors = {}
  if (!obj[themeKey].colors[colorKey]) obj[themeKey].colors[colorKey] = {}
  const safe = { ...subconfigs.value }
  if (safe.emphasis && !safe.highlight) safe.highlight = safe.emphasis
  obj[themeKey].colors[colorKey].colorMain = obj[themeKey].colors[colorKey].colorMain || {}
  obj[themeKey].colors[colorKey].colorMain[subKey] = safe
}
// Defaults e helpers de modificação
const DEFAULT_MOD_MATRIX = {
  bg: [],
  text: [{ op: 'darken', amount: 0.80 }],
  border: [{ op: 'darken', amount: 0.60 }],
  shadow: [{ op: 'darken', amount: 0.85 }],
  title: [{ op: 'darken', amount: 0.30 }],
  subtitle: [{ op: 'darken', amount: 0.10 }],
  icon: [{ op: 'darken', amount: 0.50 }],
  emphasis: [{ op: 'saturate', amount: 0.20 }, { op: 'darken', amount: 0.20 }]
}

const applyModifies = (hex, modifies = []) => {
  let c = hex
  for (const m of modifies) {
    const amt = Number(m.amount || 0)
    if (m.op === 'lighten') c = lightenHex(c, amt)
    else if (m.op === 'darken') c = darkenHex(c, amt)
    else if (m.op === 'saturate') c = saturateHex(c, amt)
    else if (m.op === 'desaturate') c = desaturateHex(c, amt)
  }
  return c
}

const baseColorFromActive = () => {
  const key = screenForm.value?.activeColor || 'red'
  return getBaseHex(key)
}

const ensureDefaultsFromActiveColor = () => {
  const base = baseColorFromActive()
  const app = (screenForm.value?.activeAppearance || 'soft')
  const scope = (screenForm.value?.activeSubKey || 'default')
  const globalMods = getGlobalFieldMods(app, scope)
  const defs = globalMods || DEFAULT_MOD_MATRIX
  const fields = [
    ['bg','bgModifies'],
    ['text','textModifies'],
    ['border','borderModifies'],
    ['shadow','shadowModifies'],
    ['title','titleModifies'],
    ['subtitle','subtitleModifies'],
    ['icon','iconModifies'],
    ['highlight','emphasisModifies']
  ]
  for (const [field, modField] of fields) {
    if (!Array.isArray(subconfigs.value[modField]) || subconfigs.value[modField].length === 0) subconfigs.value[modField] = defs[field === 'highlight' ? 'emphasis' : field] || []
    if (!subconfigs.value[field]) subconfigs.value[field] = applyModifies(base, subconfigs.value[modField])
  }
  if (!Array.isArray(subconfigs.value.gradient) || subconfigs.value.gradient.length < 2) {
    subconfigs.value.gradient = [ { color: subconfigs.value.bg, position: 0 }, { color: lightenHex(subconfigs.value.bg, 0.15), position: 100 } ]
  }
}

</script>
