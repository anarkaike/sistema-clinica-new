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
<<<<<<< Updated upstream
      <!-- Gradiente removido -->
=======
      <GradientPicker v-model:gradient="subconfigs" />
      <div class="mt-4">
        <div class="flex items-center justify-between w-[calc(100%-10px)] relative ml-[10px] mr-[10px]">
          <div
            v-for="(pos, index) in labelPositions"
            :key="index"
            class="absolute top-0 text-[12px] -ml-[20px] -mr-[20px] w-[30px] cursor-pointer text-center !px-0 !pt-[1px] gradient-stop rounded-md border !border-transparent !border-[2px]"
            :class="{ 'font-bold': selectedGradientIndex === index }"
            :style="{
              left: `${pos}%`,
              color: subconfigs.gradient[index]?.color || '#000',
              border: selectedGradientIndex === index ? `2px solid ${subconfigs.gradient[index]?.color || '#000'} !important` : 'none',
              borderRadius: selectedGradientIndex === index ? '6px' : '',
              padding: selectedGradientIndex === index ? '0 4px' : '',
              backgroundColor: labelBgForColor(subconfigs.gradient[index]?.color || '#000000'),
              boxShadow: selectedGradientIndex === index ? `0 0 0 2px ${(subconfigs.gradient[index]?.color || '#000').replace('#', '#')}33` : 'none'
            }"
            :data-testid="`gradient-stop-${index}`"
            @click="handleLabelClick(index)"
            @dblclick.stop.prevent="handleLabelDblClick(index)"
          >
            {{ pos }}
          </div>
        </div>
        <div class="mt-[30px]">
          <a-slider ref="sliderEl" v-model:value="gradientPositions" :range="true" />
          <div class="relative h-0 mt-1 overflow-visible">
            <input
              ref="inlineColorEl"
              type="color"
              v-model="selectedGradientColor"
              data-testid="gradient-color-input"
              class="fixed"
              @input="onColorInputChange"
              @change="onColorInputChange"
              :style="{ left: inlinePickerPos.left + 'px', top: inlinePickerPos.top + 'px', opacity: 0, width: '2px', height: '2px', border: 'none', outline: 'none', boxShadow: 'none', background: 'transparent', pointerEvents: 'none' }"
            />
          </div>
        </div>
        <div class="flex justify-between h-[49px] rounded border border-neutral-200 p-1 -mt-5 w-[calc(100%-15px)]">
          <div ref="gradientPreviewEl" :style="{ backgroundImage: backgroundStyleString }" class="flex-1 h-full py-1 px-2 flex items-center justify-between rounded-md" data-testid="gradient-preview">
            <div ref="angleSliderEl" class="w-[calc(100%-9px)]" :style="{ opacity: angleSliderFocused ? 1 : 0.3 }" data-testid="angle-slider-wrapper"></div>
          </div>
          <div class="w-[70px] h-full items-center flex text-xs font-bold justify-end gap-2 ml-[5px]">
            <div ref="angleKnobEl" class="relative w-[18px] h-[18px] rounded-full border border-neutral-300 cursor-pointer mr-1" data-angle-knob data-testid="angle-knob" @pointerdown="startAngleDrag">
              <div class="absolute left-1/2 top-1/2 w-[2px] h-[8px] bg-neutral-600 origin-bottom" :style="{ transform: `translate(-50%, -100%) rotate(${subconfigs.gradientAngle}deg)` }"></div>
              <div class="absolute left-1/2 top-1/2 w-2 h-2 rounded-full bg-neutral-600 border border-neutral-500 origin-bottom" data-testid="angle-dot" :style="{ transform: `translate(-50%, -100%) rotate(${subconfigs.gradientAngle}deg) translateY(-8px)` }" @pointerdown.stop="startAngleDrag"></div>
            </div>
            <span class="mr-1 w-[30px]">{{ subconfigs.gradientAngle }}°</span>
          </div>
        </div>
        <div class="mt-2 text-right">
          <a-button size="small" danger data-testid="gradient-delete-button" @click="deleteSelectedPoint">🗑</a-button>
        </div>
      </div>
>>>>>>> Stashed changes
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
<<<<<<< Updated upstream
import { onMounted, watch, ref, nextTick } from 'vue'
=======
import { onMounted, watch, ref, nextTick, computed, reactive, watchEffect } from 'vue'
import GradientPicker from './GradientPicker.vue'
>>>>>>> Stashed changes
import ColorPalettePointsModify from './ColorPalettePointsModify.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const visible = ref(false)
import { colorTabs } from '../../../utils/theme.js'
import { getBaseHex } from '../../../utils/paletteBase.ts'
import { lightenHex, darkenHex, saturateHex, desaturateHex } from '../../../utils/color.js'
import { getGlobalFieldMods } from '../../../utils/themeMods.ts'
import { Modal } from 'ant-design-vue'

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

const screenForm = defineModel('screenForm', { type: Object, default: () => ({ activeTheme: 'light', activeColor: 'red', activeSubKey: 'default', activeAppearance: 'soft' }) })
const configs = defineModel('configs', { type: [Object, String], default: () => ({}) })
const colorPoints = computed({ get() { return subconfigs.value }, set(v) { Object.assign(subconfigs.value, v || {}) } })

const gradientVersion = ref(0)
watch(() => (Array.isArray(subconfigs.value.gradient) ? subconfigs.value.gradient.length : 0), () => { gradientVersion.value++ })
const gradientDeepTick = ref(0)
watch(() => subconfigs.value.gradient, () => { gradientDeepTick.value++; console.log('gradientDeepTick incremented:', gradientDeepTick.value) }, { deep: true })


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

const sliderEl = ref(null)
const angleSliderEl = ref(null)
const angleKnobEl = ref(null)
const inlineColorEl = ref(null)
const selectedGradientIndex = ref(0)
const selectedGradientColor = ref('')
const colorPickerVisible = ref(false)
const inlinePickerPos = ref({ left: 0, top: 0 })
const angleSliderFocused = ref(false)

const latestGradientPositions = ref([])
watchEffect(() => {
  gradientDeepTick.value
  gradientVersion.value
  console.log('watchEffect latestGradientPositions triggered. gradientDeepTick:', gradientDeepTick.value)
  console.log('subconfigs.gradient length:', Array.isArray(subconfigs.value.gradient) ? subconfigs.value.gradient.length : 'not array')
  const stops = Array.isArray(subconfigs.value.gradient) && subconfigs.value.gradient.length > 0 ? subconfigs.value.gradient : [ { color: '#cccccc', position: 0 }, { color: '#ffffff', position: 100 } ]
  console.log('stops:', stops)

  const len = Array.isArray(stops) ? stops.length : 0
  console.log('len:', len)
  const pos = stops.map(g => g.position)
  console.log('pos:', pos)
  latestGradientPositions.value = len >= 3 ? [pos[0], pos[1], pos[2], 100] : pos
  console.log('latestGradientPositions updated to:', latestGradientPositions.value)
})
const gradientPositions = computed({
  get() {
    return latestGradientPositions.value
  },
  set(val) {
    const stops = subconfigs.value.gradient || []
    const arr = Array.isArray(val) ? val : []
    if (arr.length >= 4 && stops.length >= 3) {
      stops[0].position = arr[0]
      stops[1].position = arr[1]
      stops[stops.length - 1].position = arr[3]
    } else {
      const len = Math.min(stops.length, arr.length)
      for (let i = 0; i < len; i++) stops[i].position = arr[i]
    }
  }
})

const labelPositions = computed(() => {
  const stops = Array.isArray(subconfigs.value.gradient) ? subconfigs.value.gradient : []
  const pos = stops.map(g => g.position)
  if (pos.length === 2) return [pos[0], pos[1], 100]
  return pos
})


const gradientAngle = ref(subconfigs.value.gradientAngle || 0)
watch(gradientAngle, (v) => { subconfigs.value.gradientAngle = v }, { flush: 'sync' })
watch(() => subconfigs.value.gradientAngle, (v) => { gradientAngle.value = v }, { flush: 'sync' })

function labelBgForColor(hex) {
  return `rgba(${parseInt(hex.slice(1,3),16)}, ${parseInt(hex.slice(3,5),16)}, ${parseInt(hex.slice(5,7),16)}, 0.15)`
}

function updateInlinePickerPosition() {
  const host = sliderEl.value && (sliderEl.value.$el || sliderEl.value)
  if (!host) return
  const rect = host.getBoundingClientRect()
  const pos = subconfigs.value.gradient[selectedGradientIndex.value]?.position || 0
  inlinePickerPos.value = { left: Math.round(rect.left + (rect.width * pos) / 100), top: Math.round(rect.bottom + 8) }
}

function openColorPicker() {
  colorPickerVisible.value = true
  nextTick(() => { const el = inlineColorEl.value; if (el) { try { el.click() } catch {} } })
}

function onColorInputChange(e) {
  const val = (e?.target?.value) || selectedGradientColor.value
  selectedGradientColor.value = val
  const idx = selectedGradientIndex.value
  if (Array.isArray(subconfigs.value.gradient) && subconfigs.value.gradient[idx]) subconfigs.value.gradient[idx].color = val
}

function handleLabelClick(index) {
  selectedGradientIndex.value = index
  selectedGradientColor.value = subconfigs.value.gradient[index]?.color || '#000000'
  updateInlinePickerPosition()
  openColorPicker()
}

function handleLabelDblClick(index) {
  const pos = subconfigs.value.gradient[index]?.position || 0
  Modal.confirm({ title: t('theme.gradient.deletePointTitle'), content: t('theme.gradient.deletePointContent', { percent: pos }), okText: t('common.delete'), okType: 'danger', cancelText: t('common.cancel'), centered: true, onOk: () => {
    subconfigs.value.gradient.splice(index, 1)
    const nextIdx = Math.max(0, Math.min(index, subconfigs.value.gradient.length - 1))
    selectedGradientIndex.value = nextIdx
  } })
}

function deleteSelectedPoint() {
  const idx = selectedGradientIndex.value
  const pos = subconfigs.value.gradient[idx]?.position || 0
  Modal.confirm({ title: t('theme.gradient.deletePointTitle'), content: t('theme.gradient.deletePointContent', { percent: pos }), okText: t('common.delete'), okType: 'danger', cancelText: t('common.cancel'), centered: true, onOk: () => {
    subconfigs.value.gradient.splice(idx, 1)
    selectedGradientIndex.value = Math.max(0, Math.min(idx, subconfigs.value.gradient.length - 1))
  } })
}

function handlePointerDown(e) {
  const host = sliderEl.value && (sliderEl.value.$el || sliderEl.value)
  if (!host) return
  const target = e.target
  const handles = host.querySelectorAll('.ant-slider-handle')
  for (let i = 0; i < handles.length; i++) {
    const h = handles[i]
    if (h === target || (target.closest && target.closest('.ant-slider-handle') === h)) {
      selectedGradientIndex.value = i
      updateInlinePickerPosition()
      openColorPicker()
      return
    }
  }
  const rect = host.getBoundingClientRect()
  const x = e.clientX - rect.left
  const percent = Math.max(0, Math.min(100, (x / rect.width) * 100))
  Modal.confirm({ title: t('theme.gradient.addPointTitle'), content: t('theme.gradient.addPointContent', { percent: Math.round(percent) }), okText: t('theme.gradient.add'), cancelText: t('common.cancel'), centered: true, onOk: () => {
    const stops = subconfigs.value.gradient
    const newStop = { color: selectedGradientColor.value || '#000000', position: Math.round(percent) }
    const insertIdx = Math.min(2, stops.length)
    stops.splice(insertIdx, 0, newStop)
    selectedGradientIndex.value = insertIdx
    updateInlinePickerPosition()
    openColorPicker()
  } })
}

onMounted(() => {
  const host = sliderEl.value && (sliderEl.value.$el || sliderEl.value)
  if (host) host.addEventListener('pointerdown', handlePointerDown)
})

function startAngleDrag(ev) {
  const knob = angleKnobEl.value
  if (!knob) return
  const rect = knob.getBoundingClientRect()
  const centerX = rect.left + rect.width / 2
  const centerY = rect.top + rect.height / 2
  const dx0 = ev.clientX - centerX
  const dy0 = ev.clientY - centerY
  const a0 = Math.round((Math.atan2(dy0, dx0) * 180) / Math.PI)
  subconfigs.value.gradientAngle = (a0 < 0 ? a0 + 360 : a0)
  const move = (e) => {
    const dx = e.clientX - centerX
    const dy = e.clientY - centerY
    const angle = Math.round((Math.atan2(dy, dx) * 180) / Math.PI)
    let a = (angle < 0 ? angle + 360 : angle)
    if (a <= 0) a = 1
    subconfigs.value.gradientAngle = a
  }
  const up = () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up) }
  window.addEventListener('pointermove', move)
  window.addEventListener('pointerup', up)
}

function hexToRgb(hex) {
  const r = parseInt(hex.slice(1,3),16)
  const g = parseInt(hex.slice(3,5),16)
  const b = parseInt(hex.slice(5,7),16)
  return `rgb(${r}, ${g}, ${b})`
}
const backgroundStyleString = computed(() => {
  const stops = Array.isArray(subconfigs.value.gradient) ? subconfigs.value.gradient : []
  const angle = gradientAngle.value || 0
  const parts = stops
    .slice()
    .sort((a, b) => (a?.position || 0) - (b?.position || 0))
    .map(s => `${hexToRgb(s?.color || '#000000')} ${Number(s?.position || 0)}%`)
  return `linear-gradient(${angle}deg, ${parts.join(', ')})`
})
const gradientPreviewEl = ref(null)
watchEffect(() => {
  const el = gradientPreviewEl.value
  if (!el) return
  const stops = Array.isArray(subconfigs.value.gradient) ? subconfigs.value.gradient : []
  const angle = gradientAngle.value || 0
  const parts = stops
    .slice()
    .sort((a, b) => (a?.position || 0) - (b?.position || 0))
    .map(s => `${hexToRgb(s?.color || '#000000')} ${Number(s?.position || 0)}%`)
  el.style.backgroundImage = `linear-gradient(${angle}deg, ${parts.join(', ')})`
})

const sliderCSSId = ref('gpp-' + Math.random().toString(36).slice(2))
let sliderStyleEl = null
let stopsStyleEl = null
function applyHandleColors() {
  const id = sliderCSSId.value
  const colors = subconfigs.value.gradient.slice(0, 2).map(s => s.color || '#000000')
  let css = ''
  for (let i = 0; i < 2; i++) {
    const c = colors[i] || '#000000'
    css += ` [data-handle-belongs="${id}"][data-handle-index="${i}"]::after { background: ${c} !important; border-color: ${c} !important; box-shadow: 0 0 0 2px ${c}33 !important; }\n`
  }
  css += ` [data-slider-id="${id}"] .ant-slider-tooltip { display: none !important; } `
  if (!sliderStyleEl) { sliderStyleEl = document.createElement('style'); sliderStyleEl.setAttribute('data-slider-css-id', id); document.head.appendChild(sliderStyleEl) }
  sliderStyleEl.textContent = css
  const host = sliderEl.value && (sliderEl.value.$el || sliderEl.value)
  if (host) {
    const hs = host.querySelectorAll('.ant-slider-handle')
    for (let i = 0; i < hs.length; i++) {
      const h = hs[i]
      h.setAttribute('data-handle-belongs', id)
      h.setAttribute('data-handle-index', String(i))
    }
  }
}
function applyStopHoverColors() {
  const id = sliderCSSId.value
  const stops = subconfigs.value.gradient || []
  let css = ''
  for (let i = 0; i < stops.length; i++) css += ` .gradient-stop[data-stop-idx="${i}"]:hover { background-color: rgba(0,0,0,0.1) !important; }\n`
  if (!stopsStyleEl) { stopsStyleEl = document.createElement('style'); stopsStyleEl.setAttribute('data-stop-hover-css-id', id); document.head.appendChild(stopsStyleEl) }
  stopsStyleEl.textContent = css
}
onMounted(() => {
  const host = sliderEl.value && (sliderEl.value.$el || sliderEl.value)
  if (host) host.setAttribute('data-slider-id', sliderCSSId.value)
  applyStopHoverColors()
})

watch(() => subconfigs.value.gradient, () => { applyHandleColors(); applyStopHoverColors() }, { deep: true })

watch(() => selectedGradientColor.value, (v) => {
  const idx = selectedGradientIndex.value
  if (Array.isArray(subconfigs.value.gradient) && subconfigs.value.gradient[idx]) subconfigs.value.gradient[idx].color = v || subconfigs.value.gradient[idx].color
})

onMounted(() => {
  const wrap = angleSliderEl.value
  if (!wrap) return
  wrap.addEventListener('focusin', () => { angleSliderFocused.value = true })
  wrap.addEventListener('focusout', () => { angleSliderFocused.value = false })
})
defineExpose({ gradientPositions, colorPoints, gradientAngle })

</script>
