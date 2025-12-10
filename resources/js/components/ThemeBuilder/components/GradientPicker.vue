<template>
  <div class="gap-2 w-full mt-2">
    <div class="pr-[24px] pl-[10px]">
      <div class="flex items-center justify-between w-[calc(100%-10px)] relative ml-[10px] mr-[10px] mt-[2px]">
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
            backgroundColor: selectedGradientIndex === index ? hexToRgba(gradientRef.gradient[index]?.color || '#000000', 0.25) : 'transparent',
            boxShadow: selectedGradientIndex === index ? `0 0 0 2px ${(gradientRef.gradient[index]?.color || '#000').replace('#', '#')}33` : 'none'
          }"
          :data-testid="`gp-stop-${index}`"
          :data-stop-idx="index"
          @click="handleSelectPoint(index)"
          @dblclick="confirmDeletePoint(index)"
        >
          {{ pos }}
        </div>
      </div>
      <div class="mt-[30px]">
        <a-slider ref="sliderEl" v-model:value="gradientPositions" :range="true" :tooltip="{ open: false }" />
        <div class="relative h-0 mt-1 overflow-visible">
          <input
            ref="inlineColorEl"
            type="color"
            v-model="selectedGradientColor"
            :data-testid="'gp-inline-color'"
            class="absolute"
            :style="{
              left: `${gradientPositions[selectedGradientIndex]}%`,
              transform: 'translateX(-50%)',
              opacity: 0,
              width: '1px',
              height: '1px',
              border: 'none',
              outline: 'none',
              boxShadow: 'none',
              background: 'transparent'
            }"
          />
        </div>
      </div>
    </div>
    <div class="flex justify-between h-[41px] rounded border border-neutral-200 p-1 w-[calc(100%-15px)] -mt-1">
      <div :style="gradientStyle" class="flex-1 h-full py-1 px-2 flex items-center justify-between rounded-md" :data-testid="'gp-preview'">
        <div ref="angleSliderEl" class="w-[calc(100%-9px)]" :style="{ opacity: angleSliderFocused ? 1 : 0.3 }" :data-testid="'gp-angle-slider-wrapper'">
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
  </template>

<script setup>
import { ref, computed, watch, onMounted, nextTick, onBeforeUnmount } from 'vue'
import { Modal } from 'ant-design-vue'
import { DeleteOutlined } from '@ant-design/icons-vue'
const gradientRef = defineModel('gradient', { type: Object, default: () => ({ gradient: [], gradientAngle: 0 }) })

const gradientPositions = computed({
  get() { return (gradientRef.value.gradient || []).map(g => g.position) },
  set(val) {
    const stops = gradientRef.value.gradient || []
    const len = Math.min(stops.length, Array.isArray(val) ? val.length : 0)
    for (let i = 0; i < len; i++) stops[i].position = val[i]
  }
})

const selectedGradientIndex = ref(0)
const selectedGradientColor = computed({
  get() { return gradientRef.value.gradient[selectedGradientIndex.value]?.color || '#000000' },
  set(v) { if (gradientRef.value.gradient[selectedGradientIndex.value]) gradientRef.value.gradient[selectedGradientIndex.value].color = v }
})

const gradientStyle = computed(() => {
  const stops = [...(gradientRef.value.gradient || [])].sort((a, b) => a.position - b.position)
  const parts = stops.map(s => `${s.color || '#000000'} ${s.position}%`)
  return { backgroundImage: parts.length ? `linear-gradient(${gradientRef.value.gradientAngle || 0}deg, ${parts.join(', ')})` : '' }
})

const sliderEl = ref(null)
const angleSliderEl = ref(null)
const angleSliderFocused = ref(false)
const angleKnobEl = ref(null)
const colorInputEl = ref(null)
const inlineColorEl = ref(null)
const sliderCSSId = ref('gradient-picker-' + Math.random().toString(36).slice(2))
let sliderStyleEl = null
let stopsStyleEl = null
const hexToRgba = (hex, alpha) => {
  const h = hex.startsWith('#') ? hex.slice(1) : hex
  const r = parseInt(h.slice(0, 2) || '00', 16)
  const g = parseInt(h.slice(2, 4) || '00', 16)
  const b = parseInt(h.slice(4, 6) || '00', 16)
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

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
  const id = sliderCSSId.value
  const stops = gradientRef.value.gradient || []
  let css = ''
  for (let i = 0; i < stops.length; i++) {
    const c = stops[i]?.color || '#000000'
    css += ` .gradient-stop[data-stop-idx="${i}"]:hover { background-color: ${hexToRgba(c, 0.25)} !important; color: ${c} !important; border-color: ${c} !important; }\n`
  }
  if (!stopsStyleEl) {
    stopsStyleEl = document.createElement('style')
    stopsStyleEl.setAttribute('data-stop-hover-css-id', id)
    document.head.appendChild(stopsStyleEl)
  }
  stopsStyleEl.textContent = css
}

const openColorPicker = () => {
  const el = inlineColorEl.value || colorInputEl.value
  const target = el || (document.querySelector('[data-testid="gp-inline-color"]') || document.querySelector('[data-testid="gp-color-input"]'))
  if (!target) return
  try { if (typeof (target).showPicker === 'function') (target).showPicker() } catch {}
  if (typeof (target).click === 'function') (target).click()
  if (typeof (target).focus === 'function') (target).focus()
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

  e.preventDefault(); e.stopPropagation()
  const rect = root.getBoundingClientRect()
  const x = e.clientX - rect.left
  const percent = Math.max(0, Math.min(100, (x / rect.width) * 100))
  Modal.confirm({
    title: 'Adicionar novo ponto?',
    content: `Deseja adicionar um ponto em ${Math.round(percent)}%?`,
    okText: 'Adicionar', cancelText: 'Cancelar', centered: true,
    onOk: () => {
      const stops = gradientRef.value.gradient
      const newStop = { color: selectedGradientColor.value || '#000000', position: Math.round(percent) }
      let insertIdx = stops.findIndex(s => newStop.position < s.position)
      if (insertIdx === -1) insertIdx = stops.length
      stops.splice(insertIdx, 0, newStop)
      selectedGradientIndex.value = insertIdx
    }
  })
}

const confirmDeletePoint = (index) => {
  const stops = gradientRef.value.gradient
  const pos = stops[index]?.position ?? 0
  Modal.confirm({
    title: 'Excluir ponto?', content: `Deseja excluir o ponto em ${pos}%?`, okText: 'Excluir', okType: 'danger', cancelText: 'Cancelar', centered: true,
    onOk: () => {
      stops.splice(index, 1)
      const nextIdx = Math.max(0, Math.min(index, stops.length - 1))
      selectedGradientIndex.value = nextIdx
    }
  })
}

const handleSelectPoint = (index) => { selectedGradientIndex.value = index; nextTick(openColorPicker) }

onMounted(() => { nextTick(() => {
  const host = sliderEl.value && (sliderEl.value.$el || sliderEl.value)
  if (host) host.addEventListener('pointerdown', handlePointerDown, { capture: true })
  applyHandleColors(); applyStopHoverColors()
  const angleHost = angleSliderEl.value && (angleSliderEl.value.$el || angleSliderEl.value)
  if (angleHost) {
    const focusIn = () => { angleSliderFocused.value = true }
    const focusOut = () => { angleSliderFocused.value = false }
    const pointerDown = () => { angleSliderFocused.value = true }
    angleHost.addEventListener('focusin', focusIn)
    angleHost.addEventListener('focusout', focusOut)
    angleHost.addEventListener('pointerdown', pointerDown)
  }
}) })

onBeforeUnmount(() => {
  const host = sliderEl.value && (sliderEl.value.$el || sliderEl.value)
  if (host) host.removeEventListener('pointerdown', handlePointerDown, { capture: true })
  if (sliderStyleEl && sliderStyleEl.parentNode) sliderStyleEl.parentNode.removeChild(sliderStyleEl)
  if (stopsStyleEl && stopsStyleEl.parentNode) stopsStyleEl.parentNode.removeChild(stopsStyleEl)
  const angleHost = angleSliderEl.value && (angleSliderEl.value.$el || angleSliderEl.value)
  if (angleHost) {
    angleHost.removeEventListener('focusin', () => {})
    angleHost.removeEventListener('focusout', () => {})
    angleHost.removeEventListener('pointerdown', () => {})
  }
})

watch(() => (gradientRef.value.gradient || []).map(g => g.color), () => { nextTick(applyHandleColors); nextTick(applyStopHoverColors) })
watch(selectedGradientIndex, () => nextTick(applyHandleColors))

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
