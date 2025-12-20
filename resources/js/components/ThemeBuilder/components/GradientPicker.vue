<template>
  <div v-if="!props.asPopover" class="gap-2 w-full" :class="attrs.class" :style="attrs.style" :data-testid="'gp-container'">
    <div class="flex">
      <div class="flex items-center -pt-1" :data-testid="'gp-label'">
        {{ labelToShow }}
      </div>
      <div class="flex-1 pr-[24px] pl-[10px]">
        <div class="flex items-center justify-between w-[calc(100%-10px)] relative ml-[10px] mr-[10px]">
          <div
            v-for="(pos, index) in gradientPositions"
            :key="index"
            class="absolute top-0 text-[12px] -ml-[20px] -mr-[20px] w-[30px] cursor-pointer text-center !px-0 !pt-[1px] gradient-stop rounded-md border !border-transparent !border-[2px]"
            :class="{ 'font-bold': selectedGradientIndex === index }"
            :style="{
              left: `${pos}%`,
              color: gradientRef.gradient[index]?.color || '#000',
              border: selectedGradientIndex === index ? `2px solid ${gradientRef.gradient[index]?.color || '#000'} !important` : 'none',
              borderRadius: selectedGradientIndex === index ? '6px' : '',
              padding: selectedGradientIndex === index ? '0 4px' : '',
              backgroundColor: labelBgForColor(gradientRef.gradient[index]?.color || '#000000'),
              boxShadow: selectedGradientIndex === index ? `0 0 0 2px ${(gradientRef.gradient[index]?.color || '#000').replace('#', '#')}33` : 'none'
            }"
            :data-testid="`gp-stop-${index}`"
            :data-stop-idx="index"
            @click="handleLabelClick($event, index)"
            @dblclick.stop.prevent="handleLabelDblClick(index)"
          >
            {{ pos }}
          </div>
        </div>
        <div class="mt-[30px]">
          <a-slider ref="sliderEl" v-model:value="gradientPositions" :range="true" :tooltip="{ open: false }" :marks="marks">
            <template #mark="{ point }">
              <div :data-testid="`gp-mark-${point}`" class="gp-mark" :style="markStyle(point)" @click="clickMark($event, point)" @dblclick.stop.prevent="dblClickMark(point)">{{ point }}</div>
            </template>
          </a-slider>
          <div class="relative h-0 mt-1 overflow-visible">
            <input
              ref="inlineColorEl"
              type="color"
              v-model="selectedGradientColor"
              :data-testid="'gp-inline-color'"
              class="fixed"
              v-if="colorPickerVisible"
              :style="{
                left: inlinePickerPos.left + 'px',
                top: inlinePickerPos.top + 'px',
                opacity: 0,
                width: '2px',
                height: '2px',
                border: 'none',
                outline: 'none',
                boxShadow: 'none',
                background: 'transparent',
                pointerEvents: 'none'
              }"
            />
          </div>
    </div>
      <div ref="focusTrapEl" tabindex="-1" style="position:fixed;left:-9999px;top:-9999px;width:1px;height:1px;"></div>
    </div>
    <div class="flex justify-between h-[49px] rounded border border-neutral-200 p-1 -mt-5 w-[calc(100%-15px)]">
      <div class="flex-1 h-full py-1 px-2 flex items-center justify-between rounded-md relative overflow-hidden">
        <div class="absolute inset-0" :style="gradientStyle" :data-testid="'gp-preview'"></div>
        <div ref="angleSliderEl" class="w-[calc(100%-9px)] relative z-10" :style="{ opacity: angleSliderFocused ? 1 : 0.3 }" :data-testid="'gp-angle-slider-wrapper'">
          <a-slider class="w-full" :min="0" :max="360" v-model:value="gradientRef.gradientAngle" :tooltipOpen="false" :tooltip="{ open: false }" />
        </div>
      </div>
      <div class="w-[70px] h-full items-center flex text-xs font-bold justify-end gap-2 ml-[5px]">
        <div
          ref="angleKnobEl"
          class="relative w-[18px] h-[18px] rounded-full border border-neutral-300 cursor-pointer mr-1"
          data-angle-knob
          :data-testid="'gp-angle-knob'"
          @pointerdown="startAngleDrag"
        >
          <div
            class="absolute left-1/2 top-1/2 w-[2px] h-[8px] bg-neutral-600 origin-bottom"
            :style="{ transform: `translate(-50%, -100%) rotate(${gradientRef.gradientAngle}deg)` }"
          ></div>
          <div
            class="absolute left-1/2 top-1/2 w-2 h-2 rounded-full bg-neutral-600 border border-neutral-500 origin-bottom"
            :data-testid="'gp-angle-dot'"
            :style="{ transform: `translate(-50%, -100%) rotate(${gradientRef.gradientAngle}deg) translateY(-8px)` }"
            @pointerdown.stop="startAngleDrag"
          ></div>
        </div>
        <span class="mr-1 w-[30px]">
          {{ gradientRef.gradientAngle }}°
        </span>
      </div>
    </div>
    </div>
  </div>
  <div v-else>
    <a-popover v-model:open="popoverOpen" trigger="click" placement="bottomLeft">
      <template #content>
        <div class="w-[340px] p-2 flex flex-col gap-4">
          <!-- Title -->
          <div class="text-sm font-medium text-gray-700 border-b pb-2">
            {{ labelToShow || t('theme.gradient.background') || $t('Commons.button.gradiente') }}
          </div>

          <!-- Gradient Slider Section -->
          <div class="relative px-3 pt-6 pb-2">
             <!-- Stops (Labels) -->
             <div class="absolute top-0 left-3 right-3 h-6 pointer-events-none">
                <div
                  v-for="(pos, index) in gradientPositions"
                  :key="index"
                  class="absolute top-0 w-[30px] h-[20px] -ml-[15px] flex items-center justify-center cursor-pointer pointer-events-auto"
                  :class="{ 'z-10': selectedGradientIndex === index }"
                  :style="{
                    left: `${pos}%`,
                  }"
                  @click="handleLabelClick($event, index)"
                  @dblclick.stop.prevent="handleLabelDblClick(index)"
                >
                  <div
                    class="text-[10px] px-1 rounded border shadow-sm transition-all"
                    :class="{ 'font-bold scale-110 ring-2 ring-blue-500': selectedGradientIndex === index }"
                    :style="{
                      backgroundColor: labelBgForColor(gradientRef.gradient[index]?.color || '#000000'),
                      color: gradientRef.gradient[index]?.color || '#000',
                      borderColor: 'rgba(0,0,0,0.1)'
                    }"
                  >
                    {{ pos }}
                  </div>
                </div>
             </div>

             <!-- Slider -->
             <a-slider
                ref="sliderEl"
                v-model:value="gradientPositions"
                :range="true"
                :tooltip="{ open: false }"
                :marks="marks"
                class="mb-0"
              >
                <template #mark="{ point }">
                  <div
                    :data-testid="`gp-mark-${point}`"
                    class="gp-mark"
                    :style="markStyle(point)"
                    @click="clickMark($event, point)"
                    @dblclick.stop.prevent="dblClickMark(point)"
                  >{{ point }}</div>
                </template>
              </a-slider>
          </div>

          <!-- Hidden Color Input for Picker -->
          <div class="relative h-0 overflow-visible">
            <input
              ref="inlineColorEl"
              type="color"
              v-model="selectedGradientColor"
              :data-testid="'gp-inline-color'"
              class="fixed opacity-0 w-0 h-0 pointer-events-none"
              v-if="colorPickerVisible"
              :style="{
                left: inlinePickerPos.left + 'px',
                top: inlinePickerPos.top + 'px'
              }"
            />
          </div>

          <!-- Angle Control -->
          <div class="flex items-center justify-between h-[40px] rounded border border-neutral-200 px-2 bg-white">
             <div class="flex-1 pr-4">
                <a-slider class="w-full" :min="0" :max="360" v-model:value="gradientRef.gradientAngle" :tooltipOpen="false" />
             </div>
             <div class="flex items-center gap-2 border-l pl-2">
                <div
                  ref="angleKnobEl"
                  class="relative w-6 h-6 rounded-full border border-neutral-300 cursor-pointer bg-neutral-50 hover:bg-white transition-colors"
                  data-angle-knob
                  @pointerdown="startAngleDrag"
                >
                  <div class="absolute inset-0 rounded-full" :style="{ transform: `rotate(${gradientRef.gradientAngle}deg)` }">
                     <div class="absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-1/2 bg-neutral-400 origin-bottom"></div>
                     <div class="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-neutral-600 rounded-full -translate-y-0.5"></div>
                  </div>
                </div>
                <span class="text-xs font-mono w-[32px] text-right">{{ gradientRef.gradientAngle }}°</span>
             </div>
          </div>

          <!-- Selected Point Opacity Control -->
          <div class="p-3 bg-blue-50 rounded-lg border border-blue-200">
            <div class="mb-3 flex justify-between items-center">
              <span class="text-xs text-blue-700 font-medium">{{$t('ThemeBuilder.Components.GradientPicker.text.transparencia_do_ponto')}}</span>
              <span class="text-xs font-mono text-blue-600">{{ selectedPointAlpha }}%</span>
            </div>

            <div class="relative h-4 rounded-md overflow-hidden ring-1 ring-blue-200">
              <div class="absolute inset-0" style="background-image: repeating-conic-gradient(#e0f2fe 0% 25%, #ffffff 0% 50%); background-size: 8px 8px;"></div>
              <div class="absolute inset-0" :style="{ background: `linear-gradient(to right, transparent, ${selectedGradientColor})` }"></div>
              <a-slider
                v-model:value="selectedPointAlpha"
                :min="0"
                :max="100"
                class="!m-0 !p-0 h-full relative flex items-center"
                :tooltipOpen="false"
              />
            </div>

            <!-- Preset Buttons -->
            <div class="flex justify-between gap-1">
              <button v-for="val in [0, 25, 50, 75, 100]" :key="val"
                @click="selectedPointAlpha = val"
                class="flex-1 py-1 text-[10px] bg-white border border-blue-200 rounded hover:bg-blue-50 hover:border-blue-300 transition-colors"
                :class="{ 'bg-blue-100 border-blue-300 text-blue-700': selectedPointAlpha === val }"
              >
                {{ val }}%
              </button>
            </div>
          </div>

          <!-- Gradient Preview -->
          <div class="mt-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
            <div class="mb-3 flex justify-between items-center">
              <span class="text-xs text-neutral-500 font-medium">{{$t('ThemeBuilder.Components.GradientPicker.text.preview_do_gradiente')}}</span>
              <span class="text-xs font-mono text-gray-400">{{ gradientRef.gradientAngle }}°</span>
            </div>
            <div class="w-full h-12 rounded border border-gray-300" :style="gradientStyle"></div>
          </div>
        </div>
      </template>

      <!-- Trigger (Preview) -->
      <div class="cursor-pointer group">
        <div v-if="labelToShow" class="text-xs mb-1 text-gray-500">{{ labelToShow }}</div>
        <div class="border border-neutral-300 rounded-lg p-1 w-full bg-white group-hover:border-primary-400 transition-colors">
          <div :class="attrs.class" class="w-full h-8 rounded" :style="[previewStyle, attrs.style]"></div>
        </div>
      </div>
    </a-popover>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, nextTick, onBeforeUnmount, useAttrs } from 'vue'
import { Modal } from 'ant-design-vue'
import { useI18n } from 'vue-i18n'
defineOptions({ inheritAttrs: false })
const props = defineProps({ asPopover: { type: Boolean, default: false }, previewSize: { type: Number, default: 0 }, previewWidth: { type: Number, default: 140 }, previewHeight: { type: Number, default: 20 }, label: { type: String, default: '' } })
const gradientRef = defineModel('gradient', { type: Object, default: () => ({ gradient: [], gradientAngle: 0 }) })
const gradientOpacity = ref(1.0)
const { t } = useI18n()
const attrs = useAttrs()

// Color Utils
const parseColorToRgba = (str) => {
  if (!str) return { r: 0, g: 0, b: 0, a: 1 }

  if (str.startsWith('#')) {
    const hex = str.slice(1)
    let r = 0, g = 0, b = 0, a = 1
    if (hex.length === 3) {
      r = parseInt(hex[0] + hex[0], 16)
      g = parseInt(hex[1] + hex[1], 16)
      b = parseInt(hex[2] + hex[2], 16)
    } else if (hex.length === 6) {
      r = parseInt(hex.slice(0, 2), 16)
      g = parseInt(hex.slice(2, 4), 16)
      b = parseInt(hex.slice(4, 6), 16)
    } else if (hex.length === 8) {
      r = parseInt(hex.slice(0, 2), 16)
      g = parseInt(hex.slice(2, 4), 16)
      b = parseInt(hex.slice(4, 6), 16)
      a = parseInt(hex.slice(6, 8), 16) / 255
    }
    return { r, g, b, a }
  }

  if (str.startsWith('rgba')) {
    const match = str.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/)
    if (match) {
      return {
        r: parseInt(match[1]),
        g: parseInt(match[2]),
        b: parseInt(match[3]),
        a: match[4] !== undefined ? parseFloat(match[4]) : 1
      }
    }
  }

  if (str.startsWith('rgb')) {
    const match = str.match(/rgb\((\d+),\s*(\d+),\s*(\d+)\)/)
    if (match) {
      return { r: parseInt(match[1]), g: parseInt(match[2]), b: parseInt(match[3]), a: 1 }
    }
  }

  return { r: 0, g: 0, b: 0, a: 1 } // Fallback
}

const rgbaToHex6 = (r, g, b) => {
  const toHex = (n) => n.toString(16).padStart(2, '0')
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}

const isLightColor = (hex) => {
  const { r, g, b } = parseColorToRgba(hex)
  const brightness = (r * 0.299 + g * 0.587 + b * 0.114) / 255
  return brightness > 0.7
}

const labelBgForColor = (col) => (isLightColor(col) ? '#000000' : '#ffffff')

const colorToRgbaString = (color, alphaOverride = null) => {
  const { r, g, b, a } = parseColorToRgba(color)
  const finalAlpha = alphaOverride !== null ? alphaOverride : a
  return `rgba(${r}, ${g}, ${b}, ${finalAlpha})`
}




const gradientPositions = computed({
  get() {
    const stops = Array.isArray(gradientRef.value.gradient) && (gradientRef.value.gradient.length > 0)
      ? gradientRef.value.gradient
      : DEFAULT_STOPS
    return stops.map(g => g.position)
  },
  set(val) {
    const stops = gradientRef.value.gradient || []
    const len = Math.min(stops.length, Array.isArray(val) ? val.length : 0)
    for (let i = 0; i < len; i++) stops[i].position = val[i]
  }
})

const selectedGradientIndex = ref(0)
const DEFAULT_STOPS = [
  { color: '#ffffff', position: 0 },
  { color: '#000000', position: 100 }
]
const selectedGradientColor = computed({
  get() {
    const stops = Array.isArray(gradientRef.value.gradient) ? gradientRef.value.gradient : DEFAULT_STOPS
    const color = stops[selectedGradientIndex.value]?.color || (selectedGradientIndex.value === 0 ? '#ffffff' : '#000000')
    const { r, g, b } = parseColorToRgba(color)
    return rgbaToHex6(r, g, b)
  },
  set(v) {
    const stops = Array.isArray(gradientRef.value.gradient) ? gradientRef.value.gradient : DEFAULT_STOPS
    if (stops[selectedGradientIndex.value]) stops[selectedGradientIndex.value].color = v
  }
})

const selectedPointAlpha = computed({
  get() {
    const stops = Array.isArray(gradientRef.value.gradient) ? gradientRef.value.gradient : DEFAULT_STOPS
    const colorStr = stops[selectedGradientIndex.value]?.color || '#ffffff'
    return Math.round(parseColorToRgba(colorStr).a * 100)
  },
  set(val) {
    const stops = Array.isArray(gradientRef.value.gradient) ? gradientRef.value.gradient : DEFAULT_STOPS
    if (!stops[selectedGradientIndex.value]) return

    const { r, g, b } = parseColorToRgba(stops[selectedGradientIndex.value].color || '#ffffff')
    const a = val / 100
    stops[selectedGradientIndex.value].color = `rgba(${r}, ${g}, ${b}, ${a})`
  }
})

const gradientStyle = computed(() => {
  const stops = [...(gradientRef.value.gradient || [])].sort((a, b) => a.position - b.position)
  const parts = stops.map(s => `${s.color || '#000000'} ${s.position}%`)
  const gradient = parts.length ? `linear-gradient(${gradientRef.value.gradientAngle || 0}deg, ${parts.join(', ')})` : ''
  return {
    backgroundImage: gradient,
    opacity: gradientOpacity.value
  }
})

const sliderEl = ref(null)
const angleSliderEl = ref(null)
const angleSliderFocused = ref(false)
const angleKnobEl = ref(null)
const colorInputEl = ref(null)
const inlineColorEl = ref(null)
const focusTrapEl = ref(null)
const colorPickerVisible = ref(true)
const inlinePickerPos = ref({ left: 0, top: 0 })
const popoverOpen = ref(false)
const previewStyle = computed(() => ({ width: (props.previewSize ? props.previewSize : props.previewWidth) + 'px', height: (props.previewSize ? props.previewSize : props.previewHeight) + 'px', border: '1px solid #c9c9c9', borderRadius: '4px', cursor: 'pointer', backgroundImage: gradientStyle.value.backgroundImage, backgroundColor: '#ffffff', boxShadow: 'inset 0 1px 1px rgba(0,0,0,0.06)' }))
const labelToShow = computed(() => props.label || t('theme.gradient.background'))
const anchorAtRect = (rect) => {
  if (!rect) return
  inlinePickerPos.value = { left: Math.round(rect.left + rect.width / 2), top: Math.round(rect.bottom + 8) }
}
const anchorAtPoint = (left, top) => { inlinePickerPos.value = { left: Math.round(left), top: Math.round(top) } }
const updateInlinePickerPosition = () => {
  const host = sliderEl.value && (sliderEl.value.$el || sliderEl.value)
  if (!host) return
  const rect = host.getBoundingClientRect()
  const percent = Number(gradientPositions.value?.[selectedGradientIndex.value] ?? 0)
  const x = rect.left + (rect.width * percent) / 100
  const y = rect.top + rect.height + 8
  inlinePickerPos.value = { left: Math.round(x), top: Math.round(y) }
}
const sliderCSSId = ref('gradient-picker-' + Math.random().toString(36).slice(2))
let sliderStyleEl = null
let stopsStyleEl = null

const applyHandleColors = () => {
  const root = sliderEl.value && (sliderEl.value.$el || sliderEl.value)
  if (!root) return
  const id = sliderCSSId.value
  root.setAttribute('data-slider-id', id)
  const handles = root.querySelectorAll('.ant-slider-handle')
  let css = ''
  for (let i = 0; i < handles.length; i++) {
    const h = handles[i]
    const c = gradientRef.value.gradient?.[i]?.color || '#000000'
    h.classList.add('colored-handle')
    h.setAttribute('data-handle-belongs', id)
    h.setAttribute('data-handle-index', String(i))
    const shadow = i === selectedGradientIndex.value ? `0 0 0 3px ${colorToRgbaString(c, 0.4)}` : `0 0 0 2px ${colorToRgbaString(c, 0.2)}`
    css += `
      [data-handle-belongs="${id}"][data-handle-index="${i}"]::after { background: ${c} !important; border-color: ${c} !important; box-shadow: ${shadow} !important; }
      [data-handle-belongs="${id}"][data-handle-index="${i}"]:hover::after { background: ${c} !important; border-color: ${c} !important; box-shadow: ${shadow} !important; }
      [data-handle-belongs="${id}"][data-handle-index="${i}"]:focus::after { background: ${c} !important; border-color: ${c} !important; box-shadow: ${shadow} !important; }
      [data-handle-belongs="${id}"][data-handle-index="${i}"]:active::after { background: ${c} !important; border-color: ${c} !important; box-shadow: ${shadow} !important; }
    `
  }
  css += ` [data-slider-id="${id}"] .ant-slider-tooltip { display: none !important; } `
  if (!sliderStyleEl) {
    sliderStyleEl = document.createElement('style')
    sliderStyleEl.setAttribute('data-slider-css-id', id)
    document.head.appendChild(sliderStyleEl)
  }
  sliderStyleEl.textContent = css
}

const applyStopHoverColors = () => {
  const root = sliderEl.value && (sliderEl.value.$el || sliderEl.value)
  const id = sliderCSSId.value
  const stops = gradientRef.value.gradient || []
  let css = ''
  for (let i = 0; i < stops.length; i++) {
    const c = stops[i]?.color || '#000000'
    css += ` .gradient-stop[data-stop-idx="${i}"]:hover { background-color: ${colorToRgbaString(c, 0.25)} !important; color: ${c} !important; border-color: ${c} !important; }\n`
  }
  if (!stopsStyleEl) {
    stopsStyleEl = document.createElement('style')
    stopsStyleEl.setAttribute('data-stop-hover-css-id', id)
    document.head.appendChild(stopsStyleEl)
  }
  stopsStyleEl.textContent = css
}

let suppressPickerOpenOnce = false
let suppressUntil = 0
const tryShowPicker = (target) => {
  if (typeof target.click === 'function') target.click()
  if (typeof target.focus === 'function') target.focus()
}
const openColorPicker = () => {
  if (Date.now() < suppressUntil) return
  colorPickerVisible.value = true
  nextTick(() => {
    setTimeout(() => {
      const target = inlineColorEl.value || document.querySelector('[data-testid="gp-inline-color"]')
      if (!target) return
      tryShowPicker(target)
    }, 0)
  })
}

const closeColorPicker = () => {
  colorPickerVisible.value = false
  const target = inlineColorEl.value || document.querySelector('[data-testid="gp-inline-color"]')
  if (target && typeof target.blur === 'function') target.blur()
}

const handlePointerDown = (e) => {
  const root = sliderEl.value && (sliderEl.value.$el || sliderEl.value)
  if (!root) return
  const target = e.target
  const handleEls = root.querySelectorAll('.ant-slider-handle')
  let isHandleDown = false
  let downX = 0, downY = 0
  for (let i = 0; i < handleEls.length; i++) {
    const h = handleEls[i]
    if (h === target || (target.closest && target.closest('.ant-slider-handle') === h)) {
      selectedGradientIndex.value = i
      applyHandleColors()
      isHandleDown = true
      downX = e.clientX
      downY = e.clientY
      anchorAtRect(h.getBoundingClientRect())
      break
    }
  }
  const isHandle = target.closest && target.closest('.ant-slider-handle')
  if (isHandle) {
    return
  }

  e.preventDefault(); e.stopPropagation()
  const rect = root.getBoundingClientRect()
  const x = e.clientX - rect.left
  const percent = Math.max(0, Math.min(100, (x / rect.width) * 100))
  Modal.confirm({
    title: t('theme.gradient.addPointTitle'),
    content: t('theme.gradient.addPointContent', { percent: Math.round(percent) }),
    okText: t('theme.gradient.add'), cancelText: t('common.cancel'), centered: true,
    onOk: () => {
      const stops = gradientRef.value.gradient
      const newStop = { color: selectedGradientColor.value || '#000000', position: Math.round(percent) }
      let insertIdx = stops.findIndex(s => newStop.position < s.position)
      if (insertIdx === -1) insertIdx = stops.length
      stops.splice(insertIdx, 0, newStop)
      selectedGradientIndex.value = insertIdx
      anchorAtPoint(rect.left + (rect.width * percent) / 100, rect.bottom + 8)
      nextTick(() => openColorPicker())
    }
  })
}

const confirmDeletePoint = (index) => {
  closeColorPicker()
  const stops = gradientRef.value.gradient
  const pos = stops[index]?.position ?? 0
  setTimeout(() => {
    Modal.confirm({
      title: t('theme.gradient.deletePointTitle'), content: t('theme.gradient.deletePointContent', { percent: pos }), okText: t('common.delete'), okType: 'danger', cancelText: t('common.cancel'), centered: true,
      onOk: () => {
        stops.splice(index, 1)
        const nextIdx = Math.max(0, Math.min(index, stops.length - 1))
        selectedGradientIndex.value = nextIdx
      }
    })
  }, 0)
}

const handleDoubleClick = (e) => {
  const root = sliderEl.value && (sliderEl.value.$el || sliderEl.value)
  if (!root) return
  const target = e.target
  const handleEls = root.querySelectorAll('.ant-slider-handle')
  for (let i = 0; i < handleEls.length; i++) {
    const h = handleEls[i]
    if (h === target || (target.closest && target.closest('.ant-slider-handle') === h)) {
      suppressPickerOpenOnce = true
      suppressUntil = Date.now() + 500
      closeColorPicker()
      confirmDeletePoint(i)
      break
    }
  }
}

let openTimer = null
const handleLabelClick = (evt, index) => {
  selectedGradientIndex.value = index
  anchorAtRect(evt.currentTarget.getBoundingClientRect())
  if (openTimer) clearTimeout(openTimer)
  openTimer = setTimeout(() => { openColorPicker(); openTimer = null }, 200)
}
const handleLabelDblClick = (index) => {
  if (openTimer) { clearTimeout(openTimer); openTimer = null }
  suppressPickerOpenOnce = true
  suppressUntil = Date.now() + 500
  closeColorPicker()
  confirmDeletePoint(index)
}

onMounted(() => {
  const stops = Array.isArray(gradientRef.value.gradient) ? gradientRef.value.gradient : []
  if (!Array.isArray(gradientRef.value.gradient) || stops.length < 2 || stops.every(s => !s || !s.color)) {
    gradientRef.value.gradient = DEFAULT_STOPS.map(s => ({ ...s }))
  }
  if (gradientRef.value.gradientAngle == null) gradientRef.value.gradientAngle = 0
  if (selectedGradientIndex.value >= (gradientRef.value.gradient?.length || 0)) selectedGradientIndex.value = 0
  nextTick(() => {
    bindSliderListeners()
    applyHandleColors(); applyStopHoverColors()
    updateInlinePickerPosition()
    const angleHost = angleSliderEl.value && (angleSliderEl.value.$el || angleSliderEl.value)
    if (angleHost) {
      const focusIn = () => { angleSliderFocused.value = true }
      const focusOut = () => { angleSliderFocused.value = false }
      const pointerDown = () => { angleSliderFocused.value = true }
      angleHost.addEventListener('focusin', focusIn)
      angleHost.addEventListener('focusout', focusOut)
      angleHost.addEventListener('pointerdown', pointerDown)
    }
    window.addEventListener('resize', updateInlinePickerPosition)
    window.addEventListener('scroll', updateInlinePickerPosition, true)
  })
})

let listenersBound = false
const unbindSliderListeners = () => {
  const host = sliderEl.value && (sliderEl.value.$el || sliderEl.value)
  if (!host) return
  host.removeEventListener('pointerdown', handlePointerDown, { capture: true })
  host.removeEventListener('dblclick', handleDoubleClick, { capture: true })
  // click listener was added inline; remove by re-adding with a named function
}
const bindSliderListeners = () => {
  const host = sliderEl.value && (sliderEl.value.$el || sliderEl.value)
  if (!host) return
  if (listenersBound) return
  host.addEventListener('pointerdown', handlePointerDown, { capture: true })
  host.addEventListener('dblclick', handleDoubleClick, { capture: true })
  host.addEventListener('click', (e) => {
    const root = sliderEl.value && (sliderEl.value.$el || sliderEl.value)
    if (!root) return
    const target = e.target
    const handleEls = root.querySelectorAll('.ant-slider-handle')
    for (let i = 0; i < handleEls.length; i++) {
      const h = handleEls[i]
      if (h === target || (target.closest && target.closest('.ant-slider-handle') === h)) {
        anchorAtRect(h.getBoundingClientRect())
        if (openTimer) clearTimeout(openTimer)
        openTimer = setTimeout(() => { openColorPicker(); openTimer = null }, 200)
        break
      }
    }
  }, { capture: true })
  listenersBound = true
}

watch(popoverOpen, (v) => {
  if (v) {
    nextTick(() => {
      listenersBound = false
      bindSliderListeners()
      applyHandleColors()
      applyStopHoverColors()
      updateInlinePickerPosition()
    })
  } else {
    listenersBound = false
    unbindSliderListeners()
  }
})
watch(() => sliderEl.value, () => { if (props.asPopover ? popoverOpen.value : true) { listenersBound = false; nextTick(() => bindSliderListeners()) } })

onBeforeUnmount(() => {
  const host = sliderEl.value && (sliderEl.value.$el || sliderEl.value)
  if (host) {
    host.removeEventListener('pointerdown', handlePointerDown, { capture: true })
    host.removeEventListener('dblclick', handleDoubleClick, { capture: true })
  }
  if (sliderStyleEl && sliderStyleEl.parentNode) sliderStyleEl.parentNode.removeChild(sliderStyleEl)
  if (stopsStyleEl && stopsStyleEl.parentNode) stopsStyleEl.parentNode.removeChild(stopsStyleEl)
  const angleHost = angleSliderEl.value && (angleSliderEl.value.$el || angleSliderEl.value)
  if (angleHost) {
    angleHost.removeEventListener('focusin', () => {})
    angleHost.removeEventListener('focusout', () => {})
    angleHost.removeEventListener('pointerdown', () => {})
  }
  window.removeEventListener('resize', updateInlinePickerPosition)
  window.removeEventListener('scroll', updateInlinePickerPosition, true)
})

watch(
  () => (gradientRef.value.gradient || []).map(g => g.color),
  (newColors, oldColors) => {
    const n = Array.isArray(newColors) ? newColors.join('|') : ''
    const o = Array.isArray(oldColors) ? oldColors.join('|') : ''
    if (n !== o) { applyHandleColors(); applyStopHoverColors() }
  },
  { flush: 'post' }
)
watch(selectedGradientIndex, () => { applyHandleColors() }, { flush: 'post' })
const marks = computed(() => {
  const m = {}
  ;(gradientRef.value.gradient || []).forEach(s => { m[s.position] = '' })
  return m
})

const markStyle = (point) => {
  const idx = (gradientRef.value.gradient || []).findIndex(s => s.position === point)
  const c = gradientRef.value.gradient?.[idx]?.color || '#000000'
  return {
    width: '22px', height: '22px', lineHeight: '22px', borderRadius: '50%',
    border: `2px solid ${c}`, background: '#ffffff', textAlign: 'center',
    fontSize: '10px', fontWeight: '600', color: c, transform: 'translateY(-8px)'
  }
}

const clickMark = (evt, point) => {
  const idx = (gradientRef.value.gradient || []).findIndex(s => s.position === point)
  if (idx >= 0) handleLabelClick(evt, idx)
}
const dblClickMark = (point) => {
  const idx = (gradientRef.value.gradient || []).findIndex(s => s.position === point)
  if (idx >= 0) { if (openTimer) { clearTimeout(openTimer); openTimer = null } suppressPickerOpenOnce = true; suppressUntil = Date.now() + 500; closeColorPicker(); confirmDeletePoint(idx) }
}
watch(gradientPositions, () => { updateInlinePickerPosition() }, { flush: 'post' })

// Angle knob drag
let draggingAngle = false
const startAngleDrag = (e) => {
  draggingAngle = true
  const onMove = (ev) => {
    const host = (angleKnobEl.value && (angleKnobEl.value.$el || angleKnobEl.value)) || (e.currentTarget && e.currentTarget.closest && e.currentTarget.closest('[data-angle-knob]')) || e.currentTarget
    if (!draggingAngle || !host) return
    const rect = host.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = ev.clientX - cx
    const dy = ev.clientY - cy
    let ang = Math.atan2(dy, dx) * (180 / Math.PI) + 90
    if (ang < 0) ang += 360
    gradientRef.value.gradientAngle = Math.round(ang)
  }
  const onUp = () => {
    draggingAngle = false
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerup', onUp)
  }
  window.addEventListener('pointermove', onMove)
  window.addEventListener('pointerup', onUp)
}
</script>

