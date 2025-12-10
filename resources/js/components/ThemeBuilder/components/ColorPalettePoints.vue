<template>
  <div class="grid grid-cols-6">
    <div class="col-span-1">
      Fundo:
      <input type="color" v-model="colorPoints.bg" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
    <div class="col-span-1">
      Texto:
      <input type="color" v-model="colorPoints.text" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
    <div class="col-span-1">
      Borda:
      <input type="color" v-model="colorPoints.border" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
    <div class="grid grid-cols-3 gap-2 col-span-3 row-span-2">
      <div class="col-span-2 pl-2 mr-2">
        <div class="flex items-center justify-between w-[calc(100%-10px)] relative !ml-[10px] !mr-[10px] mt-[5px]">
          <div
            v-for="(pos, index) in gradientPositions"
            :key="index"
            class="absolute top-0 !text-[12px] !-ml-[20px] !-mr-[20px] w-[30px] cursor-pointer !text-center !px-0 !pt-[1px] gradient-stop"
            :class="{ 'font-bold': selectedGradientIndex === index }"
            :style="{
              left: `${pos}%`,
              color: colorPoints.gradient[index]?.color || '#000',
              border: selectedGradientIndex === index ? `2px solid ${colorPoints.gradient[index]?.color || '#000'}` : 'none',
              borderRadius: selectedGradientIndex === index ? '6px' : '',
              padding: selectedGradientIndex === index ? '0 4px' : '',
              backgroundColor: labelBgForColor(colorPoints.gradient[index]?.color || '#000000'),
              boxShadow: selectedGradientIndex === index ? `0 0 0 2px ${(colorPoints.gradient[index]?.color || '#000').replace('#', '#')}33` : 'none'
            }"
            :data-testid="`gradient-stop-${index}`"
            :data-stop-idx="index"
            @click="handleLabelClick(index)"
            @dblclick.stop.prevent="handleLabelDblClick(index)"
          >
            {{ pos }}
          </div>
        </div>
        <div class="mt-[30px]">
          <a-slider ref="sliderEl" v-model:value="gradientPositions" :range="true" :tooltip="{ open: false }" />
      </div>
    </div>

    <div class="col-span-1">
        <div class="flex justify-between items-center gap-2">
          <span>Degrade:</span>
          <DeleteOutlined :data-testid="'gradient-delete-button'" class="cursor-pointer text-neutral-700 hover:text-red-600 mr-[20px]" @click="confirmDeletePoint(selectedGradientIndex)" />
        </div>
        <input ref="colorInputEl" type="color" v-model="selectedGradientColor" :data-testid="'gradient-color-input'" v-if="colorPickerVisible" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
      </div>
      <div class="flex justify-between col-span-3 h-[41px] rounded border border-neutral-200 p-1 w-[calc(100%-15px)] -mt-2">
        <div
          ref="angleKnobEl"
          class="relative w-[25px] h-[25px] rounded-full border border-neutral-300 cursor-pointer m-[3px] mr-[20px]"
          data-angle-knob
          :data-testid="'angle-knob'"
          @pointerdown="startAngleDrag"
        >
          <div
            class="absolute left-1/2 top-1/2 w-[2px] h-4 bg-neutral-600 origin-bottom"
            :style="{ transform: `translate(-50%, -100%) rotate(${gradientAngle}deg)` }"
          ></div>
          <div
            class="absolute left-1/2 top-1/2 w-2 h-2 rounded-full bg-neutral-600 border border-neutral-500 origin-bottom"
            :data-testid="'angle-dot'"
            :style="{ transform: `translate(-50%, -100%) rotate(${gradientAngle}deg) translateY(-16px)` }"
            @pointerdown.stop="startAngleDrag"
          ></div>
        </div>
        <div :style="gradientStyle" class="flex-1 h-full p-1 flex items-center justify-between rounded-md" :data-testid="'gradient-preview'">
          <div ref="angleSliderEl" :data-testid="'angle-slider-wrapper'" class="w-full" :style="{ opacity: angleSliderFocused ? 1 : 0.3 }">
          <a-slider class="w-full" :min="0" :max="360" v-model:value="gradientAngle" :tooltip="{ open: false }" />
          </div>
        </div>
        <div class="w-[80px] h-full items-center flex text-xs text-right ml-[10px]">
          Ângulo: <span class="font-bold ">{{ gradientAngle }}°</span>
        </div>
      </div>
    </div>


    <div class="col-span-1">
      Título:
      <input type="color" v-model="colorPoints.text" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
    <div class="col-span-1">
      Sub Titulo:
      <input type="color" v-model="colorPoints.bg" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
    <div class="col-span-1">
      Icone Principal:
      <input type="color" v-model="colorPoints.border" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
    <div ref="focusTrapEl" tabindex="-1" style="position:fixed;left:-9999px;top:-9999px;width:1px;height:1px;"></div>
  </div>

  <div class="grid grid-cols-6 mt-5">
    <div class="col-span-1">
      Fundo:
      <input type="color" v-model="colorPoints.bg" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
    <div class="col-span-1">
      Texto:
      <input type="color" v-model="colorPoints.text" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
    <div class="col-span-1">
      Borda:
      <input type="color" v-model="colorPoints.border" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
    <div class="grid-cols-3 col-span-3 row-span-2">
      <GradientPicker v-model:gradient="colorPoints" />
    </div>
    <div class="col-span-1 row-span-2">
      Título:
      <input type="color" v-model="colorPoints.text" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
    <div class="col-span-1">
      Sub Titulo:
      <input type="color" v-model="colorPoints.bg" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
    <div class="col-span-1">
      Icone Principal:
      <input type="color" v-model="colorPoints.border" class="mt-1 w-[calc(100%-15px)] border rounded h-7 px-1 py-0 bg-white"/>
    </div>
  </div>
  <div class="grid grid-cols-6 mt-3 gap-3">
    <div class="grid-cols-1">
      <GradientPicker v-model:gradient="colorPoints" :asPopover="true" label="Fundo Gradiente" />
    </div>
    <div class="grid-cols-1">
      <GradientPicker v-model:gradient="colorPoints" :asPopover="true" label="Fundo Gradiente" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { Modal } from 'ant-design-vue'
import { DeleteOutlined } from '@ant-design/icons-vue'
import GradientPicker from './GradientPicker.vue'
defineOptions({ inheritAttrs: false })
const screenForm = defineModel('screenForm', {
  type: Object,
  // required: true,
  default: () =>({
    activeJson: 'partial',
    activeTheme: 'light',
    activeAppearance: 'solid'
  })
});
const configs = defineModel('configs', {
  type: [String, Object],
  // required: true,
});

const gradientSettings = computed(() => ({
  gradient: colorPoints.value.gradient || [],
  gradientAngle: colorPoints.value.gradientAngle || 0,
}))

const gradient = {
  gradient: [
    {
      color: '',
      position: 0,
    },
    {
      color: '',
      position: 50,
    },
    {
      color: '',
      position: 100,
    }
  ],
  gradientAngle: 0,
}

const colorPoints = ref({
  bg: '',
  gradient: [
    {
      color: '',
      position: 0,
    },
    {
      color: '',
      position: 50,
    },
    {
      color: '',
      position: 100,
    }
  ],
  gradientAngle: 0,
  border: '',
  text: '',
})

const gradientPositions = computed({
  get() {
    return (colorPoints.value.gradient || []).map((g) => g.position)
  },
  set(val) {
    const stops = colorPoints.value.gradient || []
    const len = Math.min(stops.length, Array.isArray(val) ? val.length : 0)
    for (let i = 0; i < len; i++) {
      stops[i].position = val[i]
    }
  }
})

const selectedGradientIndex = ref(0)
const gradientAngle = computed({
  get() { return colorPoints.value.gradientAngle ?? 0 },
  set(v) { colorPoints.value.gradientAngle = v }
})
const selectedGradientColor = computed({
  get() {
    return colorPoints.value.gradient[selectedGradientIndex.value]?.color || '#000000'
  },
  set(v) {
    if (colorPoints.value.gradient[selectedGradientIndex.value]) {
      colorPoints.value.gradient[selectedGradientIndex.value].color = v
    }
  }
})

const gradientStyle = computed(() => {
  const stops = [...(colorPoints.value.gradient || [])].sort((a, b) => a.position - b.position)
  const parts = stops.map(s => `${s.color || '#000000'} ${s.position}%`)
  return {
    backgroundImage: parts.length ? `linear-gradient(${gradientAngle.value}deg, ${parts.join(', ')})` : '',
    backgroundColor: colorPoints.value.bg || '#ffffff'
  }
})

// defineExpose será chamado ao final para evitar referências antes da inicialização

const sliderEl = ref(null)
const colorInputEl = ref(null)
const focusTrapEl = ref(null)
const colorPickerVisible = ref(true)
const sliderCSSId = ref('gradient-slider-' + Math.random().toString(36).slice(2))
let sliderStyleEl = null
let stopsStyleEl = null
const hexToRgba = (hex, alpha) => {
  const h = hex.startsWith('#') ? hex.slice(1) : hex
  const r = parseInt(h.slice(0, 2) || '00', 16)
  const g = parseInt(h.slice(2, 4) || '00', 16)
  const b = parseInt(h.slice(4, 6) || '00', 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}
const hexToRgb = (hex) => {
  const h = hex.startsWith('#') ? hex.slice(1) : hex
  return {
    r: parseInt(h.slice(0, 2) || '00', 16),
    g: parseInt(h.slice(2, 4) || '00', 16),
    b: parseInt(h.slice(4, 6) || '00', 16)
  }
}
const isLightColor = (hex) => {
  const { r, g, b } = hexToRgb(hex)
  const brightness = (r * 0.299 + g * 0.587 + b * 0.114) / 255
  return brightness > 0.7
}
const labelBgForColor = (hex) => (isLightColor(hex) ? '#000000' : '#ffffff')
const applyHandleColors = () => {
  const root = sliderEl.value && (sliderEl.value.$el || sliderEl.value)
  if (!root) return
  const id = sliderCSSId.value
  root.setAttribute('data-slider-id', id)
  const handles = root.querySelectorAll('.ant-slider-handle')
  let css = ''
  for (let i = 0; i < handles.length; i++) {
    const h = handles[i]
    const c = colorPoints.value.gradient?.[i]?.color || '#000000'
    h.classList.add('colored-handle')
    h.setAttribute('data-handle-belongs', id)
    h.setAttribute('data-handle-index', String(i))
    const shadow = i === selectedGradientIndex.value ? `0 0 0 3px ${hexToRgba(c, 0.4)}` : `0 0 0 2px ${hexToRgba(c, 0.2)}`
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
  const host = root ? root.parentElement : null
  const id = sliderCSSId.value
  const stops = colorPoints.value.gradient || []
  let css = ''
  for (let i = 0; i < stops.length; i++) {
    const c = stops[i]?.color || '#000000'
    css += ` [data-slider-id="${id}"] ~ div .gradient-stop[data-stop-idx="${i}"]:hover { background-color: ${hexToRgba(c, 0.25)} !important; color: ${c} !important; border-color: ${c} !important; }\n`
  }
  if (!stopsStyleEl) {
    stopsStyleEl = document.createElement('style')
    stopsStyleEl.setAttribute('data-stop-hover-css-id', id)
    document.head.appendChild(stopsStyleEl)
  }
  stopsStyleEl.textContent = css
}
let pendingPickerOpen = false
let gestureListener = null
const tryShowPicker = (target) => {
  if (typeof target.click === 'function') target.click()
  if (typeof target.focus === 'function') target.focus()
}
const openColorPicker = () => {
  colorPickerVisible.value = true
  const el = colorInputEl.value
  const target = el || (document.querySelector('[data-testid="gradient-color-input"]'))
  if (!target) return
  tryShowPicker(target)
  if (!pendingPickerOpen) {
    pendingPickerOpen = true
    gestureListener = () => {
      tryShowPicker(target)
      pendingPickerOpen = false
      window.removeEventListener('pointerdown', gestureListener, true)
      gestureListener = null
    }
    window.addEventListener('pointerdown', gestureListener, true)
  }
}

const closeColorPicker = () => {
  colorPickerVisible.value = false
  const el = colorInputEl.value
  const target = el || (document.querySelector('[data-testid="gradient-color-input"]'))
  if (!target) return
  if (typeof target.blur === 'function') target.blur()
  const trap = focusTrapEl.value && (focusTrapEl.value.$el || focusTrapEl.value)
  if (trap && typeof trap.focus === 'function') trap.focus()
  if (gestureListener) {
    window.removeEventListener('pointerdown', gestureListener, true)
    gestureListener = null
    pendingPickerOpen = false
  }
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
      break
    }
  }

  const isHandle = target.closest && target.closest('.ant-slider-handle')
  if (isHandle) {
    const onUp = (ev) => {
      window.removeEventListener('pointerup', onUp, true)
      const dx = Math.abs((ev && (ev.clientX ?? downX)) - downX)
      const dy = Math.abs((ev && (ev.clientY ?? downY)) - downY)
      if (isHandleDown && dx < 3 && dy < 3) openColorPicker()
    }
    window.addEventListener('pointerup', onUp, true)
    return
  }

  e.preventDefault()
  e.stopPropagation()

  const rect = root.getBoundingClientRect()
  const x = e.clientX - rect.left
  const percent = Math.max(0, Math.min(100, (x / rect.width) * 100))

  Modal.confirm({
    title: 'Adicionar novo ponto?',
    content: `Deseja adicionar um ponto em ${Math.round(percent)}%?`,
    okText: 'Adicionar',
    cancelText: 'Cancelar',
    centered: true,
    onOk: () => {
      const stops = colorPoints.value.gradient
      const newStop = { color: selectedGradientColor.value || '#000000', position: Math.round(percent) }
      let insertIdx = stops.findIndex(s => newStop.position < s.position)
      if (insertIdx === -1) insertIdx = stops.length
      stops.splice(insertIdx, 0, newStop)
      selectedGradientIndex.value = insertIdx
      nextTick(() => openColorPicker())
    }
  })
}

const handleDoubleClick = (e) => {
  const root = sliderEl.value && (sliderEl.value.$el || sliderEl.value)
  if (!root) return
  const target = e.target
  const handleEls = root.querySelectorAll('.ant-slider-handle')
  for (let i = 0; i < handleEls.length; i++) {
    const h = handleEls[i]
    if (h === target || (target.closest && target.closest('.ant-slider-handle') === h)) {
      confirmDeletePoint(i)
      break
    }
  }
}

const confirmDeletePoint = (index) => {
  closeColorPicker()
  const stops = colorPoints.value.gradient
  const pos = stops[index]?.position ?? 0
  setTimeout(() => {
    Modal.confirm({
      title: 'Excluir ponto?',
      content: `Deseja excluir o ponto em ${pos}%?`,
      okText: 'Excluir',
      okType: 'danger',
      cancelText: 'Cancelar',
      centered: true,
      onOk: () => {
        stops.splice(index, 1)
        const nextIdx = Math.max(0, Math.min(index, stops.length - 1))
        selectedGradientIndex.value = nextIdx
      }
    })
  }, 0)
}

onMounted(() => {
  nextTick(() => {
    const host = sliderEl.value && (sliderEl.value.$el || sliderEl.value)
    if (host) {
      host.addEventListener('pointerdown', handlePointerDown, { capture: true })
      host.addEventListener('dblclick', handleDoubleClick, { capture: true })
    }
    applyHandleColors()
    applyStopHoverColors()
    if (!document.head.querySelector('style[data-hide-slider-tooltip]')) {
      const st = document.createElement('style')
      st.setAttribute('data-hide-slider-tooltip', 'true')
      st.textContent = '.ant-slider-tooltip{display:none !important;}'
      document.head.appendChild(st)
    }
    const angleHost = angleSliderEl.value && (angleSliderEl.value.$el || angleSliderEl.value)
    if (angleHost) {
      const focusIn = () => { angleSliderFocused.value = true }
      const focusOut = () => { angleSliderFocused.value = false }
      const pointerDown = () => { angleSliderFocused.value = true }
      angleHost.addEventListener('focusin', focusIn)
      angleHost.addEventListener('focusout', focusOut)
      angleHost.addEventListener('pointerdown', pointerDown)
    }
  })
})

onBeforeUnmount(() => {
  const host = sliderEl.value && (sliderEl.value.$el || sliderEl.value)
  if (host) {
    host.removeEventListener('pointerdown', handlePointerDown, { capture: true })
    host.removeEventListener('dblclick', handleDoubleClick, { capture: true })
  }
  if (sliderStyleEl && sliderStyleEl.parentNode) {
    sliderStyleEl.parentNode.removeChild(sliderStyleEl)
    sliderStyleEl = null
  }
  if (stopsStyleEl && stopsStyleEl.parentNode) {
    stopsStyleEl.parentNode.removeChild(stopsStyleEl)
    stopsStyleEl = null
  }
  const angleHost = angleSliderEl.value && (angleSliderEl.value.$el || angleSliderEl.value)
  if (angleHost) {
    angleHost.removeEventListener('focusin', () => {})
    angleHost.removeEventListener('focusout', () => {})
    angleHost.removeEventListener('pointerdown', () => {})
  }
})

watch(() => (colorPoints.value.gradient || []).map(g => g.color), () => { nextTick(applyHandleColors); nextTick(applyStopHoverColors) })
watch(selectedGradientIndex, () => nextTick(applyHandleColors))

defineExpose({ colorPoints, selectedGradientIndex, gradientPositions, applyHandleColors })

// Angle knob drag
let draggingAngle = false
const angleKnobEl = ref(null)
const angleSliderEl = ref(null)
const angleSliderFocused = ref(false)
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
    gradientAngle.value = Math.round(ang)
  }
  const onUp = () => {
    draggingAngle = false
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerup', onUp)
  }
  window.addEventListener('pointermove', onMove)
  window.addEventListener('pointerup', onUp)
}

const handleSelectPoint = (index) => {
  selectedGradientIndex.value = index
  nextTick(() => {
    openColorPicker()
  })
}

let labelClickTimer = null
const handleLabelClick = (index) => {
  selectedGradientIndex.value = index
  if (labelClickTimer) clearTimeout(labelClickTimer)
  labelClickTimer = setTimeout(() => { openColorPicker(); labelClickTimer = null }, 200)
}
const handleLabelDblClick = (index) => {
  if (labelClickTimer) { clearTimeout(labelClickTimer); labelClickTimer = null }
  confirmDeletePoint(index)
}
</script>
