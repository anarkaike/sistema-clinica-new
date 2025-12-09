<template>
  <div class="inline-block" :class="attrs.class" :style="attrs.style" @keydown.esc="closeAll">
    <a-popover v-if="hasPopover || confirm" v-model:open="open" placement="bottomRight" trigger="click">
      <template #content>
        <div v-if="hasPopover">
          <slot name="popover" />
        </div>
        <div v-else class="min-w-[260px]">
          <div class="text-sm mb-2">{{ confirmText }}</div>
          <div class="flex justify-end gap-2">
            <a-button size="middle" class="py-2 rounded-xl" @click="closeAll">Cancelar</a-button>
            <a-button danger type="primary" size="middle" class="py-2 rounded-xl" @click="confirmAction" :disabled="loading">
              Confirmar
            </a-button>
          </div>
        </div>
      </template>
      <component :is="showTooltip ? 'a-tooltip' : 'span'" v-bind="showTooltip ? { title: tooltip, placement: tooltipPlacement, mouseEnterDelay: tooltipDelay } : {}">
        <a-button
          v-bind="buttonAttrs"
          :disabled="disabled || loading"
          :class="['py-2 !rounded-[10px] font-semibold inline-flex items-center gap-2', appearanceClass, disabledClass, onlyicon ? 'px-2 !gap-0 justify-center' : '', attrs.class]"
          :style="mergeStyle(computedButtonStyle, attrs.style)"
          size="middle"
          @click="onClick"
          @mouseenter="onMouse(true)"
          @mouseleave="onMouse(false)"
          :aria-haspopup="true"
          :aria-expanded="open"
        >
          <template #icon>
            <span v-if="icon && iconPosition==='left'" class="anticon"><Icon :name="icon" :class="[onlyicon ? 'w-4 h-4 -mt-[5.5px]' : 'w-4 h-4 -mt-[7.5px] -ml-[7px]', rotated ? 'transition-transform duration-200 rotate-180' : 'transition-transform duration-200 rotate-0']" /></span>
          </template>
          <span v-if="!onlyicon" class="-mt-[8px] mb-[5px] -mr-[7px] font-semibold">{{ label }}</span>
          <Icon v-if="icon && iconPosition==='right'" :name="icon" :class="iconClass" />
          <Icon v-if="loading" name="Loader" class="w-4 h-4 animate-spin" />
          <span v-if="hasCaret" class="anticon"><Icon name="ChevronDown" :class="caretClass" /></span>
        </a-button>
      </component>
    </a-popover>
    <component v-else :is="showTooltip ? 'a-tooltip' : 'span'" v-bind="showTooltip ? { title: tooltip, placement: tooltipPlacement, mouseEnterDelay: tooltipDelay } : {}">
      <a-button
        v-bind="buttonAttrs"
        :disabled="disabled || loading"
        :class="['py-2 !rounded-[10px] font-semibold inline-flex items-center gap-2', appearanceClass, disabledClass, onlyicon ? 'px-2 !gap-0 justify-center' : '', attrs.class]"
        :style="mergeStyle(computedButtonStyle, attrs.style)"
        size="middle"
        @click="emit('click')"
        @mouseenter="onMouse(true)"
        @mouseleave="onMouse(false)"
      >
        <template #icon>
          <span v-if="icon && iconPosition==='left'" class="anticon"><Icon :name="icon" :class="[onlyicon ? 'w-4 h-4 -mt-[5.5px]' : 'w-4 h-4 -mt-[7.5px] -ml-[7px]', rotated ? 'transition-transform duration-200 rotate-180' : 'transition-transform duration-200 rotate-0']" /></span>
        </template>
        <span v-if="!onlyicon" class="-mt-[5.5px] mb-[5px] -mr-[7px] font-semibold">{{ label }}</span>
        <Icon v-if="icon && iconPosition==='right'" :name="icon" :class="iconClass" />
        <Icon v-if="loading" name="Loader" class="w-4 h-4 animate-spin" />
      </a-button>
    </component>
  </div>
</template>

<script setup>
import Icon from '../Icon.vue'
import { computed, ref, onMounted, onBeforeUnmount, watch, useAttrs } from 'vue'
defineOptions({ inheritAttrs: false })
const attrs = useAttrs()
const buttonAttrs = computed(() => {
  const { class: _c, style: _s, ...rest } = attrs
  return rest
})

const props = defineProps({
  label: { type: String, default: '' },
  icon: { type: String, default: null },
  iconPosition: { type: String, default: 'left' },
  color: { type: String, default: 'neutral' },
  appearance: { type: String, default: 'soft' },
  size: { type: String, default: 'md' },
  loading: { type: Boolean, default: false },
  disabled: { type: Boolean, default: false },
  popover: { type: Boolean, default: false },
  caret: { type: Boolean, default: false },
  confirm: { type: Boolean, default: false },
  confirmText: { type: String, default: 'Tem certeza desta ação?' },
  buttonStyle: { type: [Object, String], default: null },
  onlyicon: { type: Boolean, default: false },
  rotated: { type: Boolean, default: false },
  darkFactors: { type: Object, default: null },
  tooltip: { type: String, default: '' },
  tooltipPlacement: { type: String, default: 'top' },
  tooltipDelay: { type: Number, default: 0.2 },
})
const emit = defineEmits(['click','confirm'])

const open = ref(false)
const uid = Math.random().toString(36).slice(2) + Date.now()
const hasPopover = computed(() => props.popover)
const showTooltip = computed(() => !!props.tooltip)
function onClick(){
  if (props.confirm || hasPopover.value) { open.value = !open.value; if (open.value) broadcastOpen(); return }
  emit('click')
}
function closeAll(){ open.value = false }
function confirmAction(){ emit('confirm'); closeAll() }

const hasCaret = computed(() => (props.caret ?? true) && (props.popover || props.confirm))

const sizeClass = computed(() => ({ sm: 'h-8 px-3 text-sm', md: 'h-9 px-3 text-sm', lg: 'h-10 px-4 text-base' }[props.size]))

const colorMap = {
  neutral: { solid: 'bg-neutral-600 text-white', outline: 'bg-transparent border border-neutral-300 text-neutral-700', soft: 'bg-neutral-100 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-neutral-700 !border-0 !shadow-none' },
  green: { solid: 'bg-green-600 text-white', outline: 'bg-transparent border border-green-600 text-green-700', soft: 'bg-green-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-green-700 !border-0 !shadow-none' },
  blue:  { solid: 'bg-blue-600 text-white', outline: 'bg-transparent border border-blue-600 text-blue-700', soft: 'bg-blue-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-blue-700 !border-0 !shadow-none' },
  red:   { solid: 'bg-red-600 text-white', outline: 'bg-transparent border border-red-600 text-red-700', soft: 'bg-red-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-red-700 !border-0 !shadow-none' },
  violet:{ solid: 'bg-violet-600 text-white', outline: 'bg-transparent border border-violet-600 text-violet-700', soft: 'bg-violet-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-violet-700 !border-0 !shadow-none' },
  purple:{ solid: 'bg-violet-600 text-white', outline: 'bg-transparent border border-violet-600 text-violet-700', soft: 'bg-violet-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-violet-700 !border-0 !shadow-none' },
  amber: { solid: 'bg-amber-500 text-white', outline: 'bg-transparent border border-amber-500 text-amber-600', soft: 'bg-amber-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-amber-600 !border-0 !shadow-none' },
  orange:{ solid: 'bg-orange-600 text-white', outline: 'bg-transparent border border-orange-600 text-orange-700', soft: 'bg-orange-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-orange-700 !border-0 !shadow-none' },
  black: { solid: 'bg-black text-white', outline: 'bg-transparent border border-black text-black', soft: 'bg-neutral-900 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-black !border-0 !shadow-none' },
  gray:  { solid: 'bg-gray-600 text-white', outline: 'bg-transparent border border-gray-600 text-gray-700', soft: 'bg-gray-100 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-gray-700 !border-0 !shadow-none' },
  pink:  { solid: 'bg-pink-600 text-white', outline: 'bg-transparent border border-pink-600 text-pink-700', soft: 'bg-pink-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-pink-700 !border-0 !shadow-none' },
  yellow:{ solid: 'bg-yellow-500 text-white', outline: 'bg-transparent border border-yellow-500 text-yellow-600', soft: 'bg-yellow-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-yellow-600 !border-0 !shadow-none' },
  lime:  { solid: 'bg-lime-600 text-white', outline: 'bg-transparent border border-lime-600 text-lime-700', soft: 'bg-lime-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-lime-700 !border-0 !shadow-none' },
  emerald:{ solid: 'bg-emerald-600 text-white', outline: 'bg-transparent border border-emerald-600 text-emerald-700', soft: 'bg-emerald-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-emerald-700 !border-0 !shadow-none' },
  teal:  { solid: 'bg-teal-600 text-white', outline: 'bg-transparent border border-teal-600 text-teal-700', soft: 'bg-teal-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-teal-700 !border-0 !shadow-none' },
  cyan:  { solid: 'bg-cyan-600 text-white', outline: 'bg-transparent border border-cyan-600 text-cyan-700', soft: 'bg-cyan-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-cyan-700 !border-0 !shadow-none' },
  sky:   { solid: 'bg-sky-600 text-white', outline: 'bg-transparent border border-sky-600 text-sky-700', soft: 'bg-sky-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-sky-700 !border-0 !shadow-none' },
  indigo:{ solid: 'bg-indigo-600 text-white', outline: 'bg-transparent border border-indigo-600 text-indigo-700', soft: 'bg-indigo-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-indigo-700 !border-0 !shadow-none' },
  fuchsia:{ solid: 'bg-fuchsia-600 text-white', outline: 'bg-transparent border border-fuchsia-600 text-fuchsia-700', soft: 'bg-fuchsia-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-fuchsia-700 !border-0 !shadow-none' },
  rose:  { solid: 'bg-rose-600 text-white', outline: 'bg-transparent border border-rose-600 text-rose-700', soft: 'bg-rose-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-rose-700 !border-0 !shadow-none' },
  slate: { solid: 'bg-slate-600 text-white', outline: 'bg-transparent border border-slate-600 text-slate-700', soft: 'bg-slate-100 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-slate-700 !border-0 !shadow-none' },
  zinc:  { solid: 'bg-zinc-600 text-white', outline: 'bg-transparent border border-zinc-600 text-zinc-700', soft: 'bg-zinc-100 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-zinc-700 !border-0 !shadow-none' },
  stone: { solid: 'bg-stone-600 text-white', outline: 'bg-transparent border border-stone-600 text-stone-700', soft: 'bg-stone-100 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-stone-700 !border-0 !shadow-none' },
}
const appearanceClass = computed(() => colorMap[props.color]?.[props.appearance] || colorMap.neutral.soft)
const disabledClass = computed(() => (props.disabled || props.loading) ? 'opacity-60 pointer-events-none' : '')
const iconClass = computed(() => {
  const base = { sm:'w-4 h-4', md:'w-4 h-4', lg:'w-5 h-5' }[props.size]
  const rotate = props.rotated ? 'transition-transform duration-200 rotate-180' : 'transition-transform duration-200 rotate-0'
  return [base, rotate].join(' ')
})

const isDark = ref(false)
function updateDark(){
  try {
    const el = document?.documentElement
    isDark.value = !!(el && (el.classList.contains('dark') || el.getAttribute('data-theme') === 'dark'))
  } catch {}
}
let cleanup = () => {}
onMounted(() => {
  updateDark()
  try {
    const el = document?.documentElement
    const obs = new MutationObserver(updateDark)
    obs.observe(el, { attributes: true, attributeFilter: ['class','data-theme'] })
    cleanup = () => obs.disconnect()
  } catch {}
})
onBeforeUnmount(() => cleanup())

function hexToRgb(hex){
  const h = hex.replace('#','')
  const v = h.length === 3 ? h.split('').map(x => x+x).join('') : h
  const r = parseInt(v.slice(0,2),16), g = parseInt(v.slice(2,4),16), b = parseInt(v.slice(4,6),16)
  return { r, g, b }
}
function rgbToHsl(r,g,b){
  r/=255; g/=255; b/=255
  const max=Math.max(r,g,b), min=Math.min(r,g,b)
  let h,s; const l=(max+min)/2
  if(max===min){ h=0; s=0 } else {
    const d=max-min
    s=l>0.5? d/(2-max-min) : d/(max+min)
    switch(max){
      case r: h=(g-b)/d + (g<b?6:0); break
      case g: h=(b-r)/d + 2; break
      default: h=(r-g)/d + 4
    }
    h/=6
  }
  return { h, s, l }
}
function hslToHex(h,s,l){
  function hue2rgb(p,q,t){ if(t<0) t+=1; if(t>1) t-=1; if(t<1/6) return p+(q-p)*6*t; if(t<1/2) return q; if(t<2/3) return p+(q-p)*(2/3 - t)*6; return p }
  let r,g,b
  if(s===0){ r=g=b=l } else {
    const q=l<0.5? l*(1+s) : l+s - l*s
    const p=2*l - q
    r=hue2rgb(p,q,h+1/3)
    g=hue2rgb(p,q,h)
    b=hue2rgb(p,q,h-1/3)
  }
  const toHex=v=>{ const x=Math.round(v*255).toString(16).padStart(2,'0'); return x }
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`
}
function adjust(hex, opts={}){
  const { r,g,b } = hexToRgb(hex)
  let { h,s,l } = rgbToHsl(r,g,b)
  const darken = opts.darken ?? 0
  const desaturate = opts.desaturate ?? 0
  s = Math.max(0, Math.min(1, s * (1 - desaturate)))
  l = Math.max(0, Math.min(1, l * (1 - darken)))
  return hslToHex(h,s,l)
}

function themeKey(){ return isDark.value ? 'dark' : 'light' }
function getSolidFactors(styles){
  const fStyles = styles?.factors?.[themeKey()]?.solid
  const fProps = props.darkFactors?.solid
  return { darken: (fStyles?.darken ?? fProps?.darken ?? 0.24), desaturate: (fStyles?.desaturate ?? fProps?.desaturate ?? 0.25) }
}
function adjustDarkWithStyles(styles, hex){ return adjust(hex, getSolidFactors(styles)) }
function getSoftEndFactors(styles){
  const fStyles = styles?.factors?.[themeKey()]?.soft?.end
  const fProps = props.darkFactors?.soft?.end
  return { darken: (fStyles?.darken ?? fProps?.darken ?? 0.30), desaturate: (fStyles?.desaturate ?? fProps?.desaturate ?? 0.30) }
}
function adjustSoftEndWithStyles(styles, hex){ return adjust(hex, getSoftEndFactors(styles)) }
function getSoftStartDarken(styles){
  const fStyles = styles?.factors?.[themeKey()]?.soft?.start
  const fProps = props.darkFactors?.soft?.start
  return (fStyles?.darken ?? fProps?.darken ?? 0.30)
}
function adjustSoftStartWithStyles(styles, hex){ return adjust(hex, { darken: getSoftStartDarken(styles), desaturate: 0 }) }

function applyOps(hex, spec){
  if (!spec) return hex
  const { r,g,b } = hexToRgb(hex)
  let { h,s,l } = rgbToHsl(r,g,b)
  const ops = Array.isArray(spec.ops) ? spec.ops : []
  const merged = {
    darken: spec.darken ?? 0,
    lighten: spec.lighten ?? 0,
    desaturate: spec.desaturate ?? 0,
    saturate: spec.saturate ?? 0
  }
  ops.forEach(op => {
    const t = op?.type
    const amt = op?.amount ?? 0
    if (t === 'darken') merged.darken += amt
    else if (t === 'lighten') merged.lighten += amt
    else if (t === 'desaturate') merged.desaturate += amt
    else if (t === 'saturate') merged.saturate += amt
  })
  s = Math.max(0, Math.min(1, s * (1 - merged.desaturate)))
  s = Math.max(0, Math.min(1, s * (1 + merged.saturate)))
  l = Math.max(0, Math.min(1, l * (1 - merged.darken)))
  l = Math.max(0, Math.min(1, l * (1 + merged.lighten)))
  return hslToHex(h,s,l)
}

const DEFAULT_DARK_FACTORS = {
  soft: {
    general: { darken: 0.30, desaturate: 0.30 },
    start: { darken: 0.30 },
    end: { darken: 0.30, desaturate: 0.30 },
    border: { darken: 0.20 },
    text: {}
  },
  solid: {
    general: { darken: 0.24, desaturate: 0.25 },
    text: {}
  }
}

function resolveSpec(styles, appearance, target){
  const theme = themeKey()
  const fromStylesGeneral = styles?.factors?.[theme]?.[appearance]?.general || {}
  const fromStylesTarget = styles?.factors?.[theme]?.[appearance]?.[target] || {}
  const fromPropsGeneral = props.darkFactors?.[appearance]?.general || {}
  const fromPropsTarget = props.darkFactors?.[appearance]?.[target] || {}
  const defaultsGeneral = DEFAULT_DARK_FACTORS[appearance]?.general || {}
  const defaultsTarget = DEFAULT_DARK_FACTORS[appearance]?.[target] || {}
  return { ...defaultsGeneral, ...defaultsTarget, ...fromStylesGeneral, ...fromStylesTarget, ...fromPropsGeneral, ...fromPropsTarget }
}

function applyFor(styles, appearance, target, hex){
  if (!isDark.value) return hex
  const spec = resolveSpec(styles, appearance, target)
  return applyOps(hex, spec)
}

const computedButtonStyle = computed(() => {
  if (props.buttonStyle) return props.buttonStyle
  const key = (props.color === 'purple') ? 'violet' : props.color
  /*
  {
    "factors": {
      "dark": {
        "soft": {
          "general": { "darken": 0.30, "lighten": 0, "desaturate": 0.30, "saturate": 0, "ops": [ { "type": "darken", "amount": 0 }, { "type": "lighten", "amount": 0 }, { "type": "desaturate", "amount": 0 }, { "type": "saturate", "amount": 0 } ] },
          "start":   { "darken": 0.30, "lighten": 0, "desaturate": 0,    "saturate": 0, "ops": [] },
          "end":     { "darken": 0.30, "lighten": 0, "desaturate": 0.30, "saturate": 0, "ops": [] },
          "border":  { "darken": 0.20, "lighten": 0, "desaturate": 0,    "saturate": 0, "ops": [] },
          "text":    { "darken": 0,    "lighten": 0, "desaturate": 0,    "saturate": 0, "ops": [] }
        },
        "solid": {
          "general": { "darken": 0.24, "lighten": 0, "desaturate": 0.25, "saturate": 0, "ops": [] },
          "text":    { "darken": 0,    "lighten": 0, "desaturate": 0,    "saturate": 0, "ops": [] }
        },
        "outline": {
          "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
          "border":  { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
          "text":    { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] }
        },
        "ghost": {
          "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
          "text":    { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] }
        }
      },
      "light": {
        "soft":   { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
        "solid":  { "general": {}, "text": {} },
        "outline":{ "general": {}, "border": {}, "text": {} },
        "ghost":  { "general": {}, "text": {} }
      }
    }
  }
  */
  const styles = {
    green:  { 
      text:'#16a34a', hover:'#15803d', bright:'#22c55e', base:'#dcfce7', hoverEnd:'#bbf7d0', 
      "factors": {
        "dark": {
          "soft": {
            // "general": { "darken": 0.30, "lighten": 0, "desaturate": 0.30, "saturate": 0, "ops": [ { "type": "darken", "amount": 0 }, { "type": "lighten", "amount": 0 }, { "type": "desaturate", "amount": 0 }, { "type": "saturate", "amount": 0 } ] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.5, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0,   "desaturate": 0,   "saturate": 0, "ops": [] }
          },
          "solid": {
            "general": { "darken": 0.24, "lighten": 0, "desaturate": 0.25, "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0, "desaturate": 0,    "saturate": 0, "ops": [] }
          },
          "outline": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0.5,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0.5,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.85, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0.85, "desaturate": 0, "saturate": 0, "ops": [] }
          },
          "ghost": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] }
          }
        },
        "light": {
          "soft":   { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
          "solid":  { "general": {}, "text": {} },
          "outline":{ "general": {}, "border": {}, "text": {} },
          "ghost":  { "general": {}, "text": {} }
        }
      }  
    },
    blue:   { 
      text:'#2563eb', hover:'#1d4ed8', bright:'#0a66fc', base:'#dbeafe', hoverEnd:'#bfdbfe', 
      "factors": {
        "dark": {
          "soft": {
            // "general": { "darken": 0.30, "lighten": 0, "desaturate": 0.30, "saturate": 0, "ops": [ { "type": "darken", "amount": 0 }, { "type": "lighten", "amount": 0 }, { "type": "desaturate", "amount": 0 }, { "type": "saturate", "amount": 0 } ] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.5, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0,   "desaturate": 0,   "saturate": 0, "ops": [] }
          },
          "solid": {
            "general": { "darken": 0.24, "lighten": 0, "desaturate": 0.25, "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0, "desaturate": 0,    "saturate": 0, "ops": [] }
          },
          "outline": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0.5,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0.5,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.85, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0.85, "desaturate": 0, "saturate": 0, "ops": [] }
          },
          "ghost": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] }
          }
        },
        "light": {
          "soft":   { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
          "solid":  { "general": {}, "text": {} },
          "outline":{ "general": {}, "border": {}, "text": {} },
          "ghost":  { "general": {}, "text": {} }
        }
      }
    },
    amber:  { 
      text:'#f59e0b', hover:'#d97706', bright:'#f59e0b', base:'#fef3c7', hoverEnd:'#fde68a', 
      "factors": {
        "dark": {
          "soft": {
            // "general": { "darken": 0.30, "lighten": 0, "desaturate": 0.30, "saturate": 0, "ops": [ { "type": "darken", "amount": 0 }, { "type": "lighten", "amount": 0 }, { "type": "desaturate", "amount": 0 }, { "type": "saturate", "amount": 0 } ] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.5, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0,   "desaturate": 0,   "saturate": 0, "ops": [] }
          },
          "solid": {
            "general": { "darken": 0.24, "lighten": 0, "desaturate": 0.25, "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0, "desaturate": 0,    "saturate": 0, "ops": [] }
          },
          "outline": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0.5,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0.5,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.85, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0.85, "desaturate": 0, "saturate": 0, "ops": [] }
          },
          "ghost": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] }
          }
        },
        "light": {
          "soft":   { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
          "solid":  { "general": {}, "text": {} },
          "outline":{ "general": {}, "border": {}, "text": {} },
          "ghost":  { "general": {}, "text": {} }
        }
      }
    },
    orange: { 
      text:'#ea580c', hover:'#c2410c', bright:'#f97316', base:'#ffedd5', hoverEnd:'#fed7aa', 
      "factors": {
        "dark": {
          "soft": {
            // "general": { "darken": 0.30, "lighten": 0, "desaturate": 0.30, "saturate": 0, "ops": [ { "type": "darken", "amount": 0 }, { "type": "lighten", "amount": 0 }, { "type": "desaturate", "amount": 0 }, { "type": "saturate", "amount": 0 } ] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.5, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0,   "desaturate": 0,   "saturate": 0, "ops": [] }
          },
          "solid": {
            "general": { "darken": 0.24, "lighten": 0, "desaturate": 0.25, "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0, "desaturate": 0,    "saturate": 0, "ops": [] }
          },
          "outline": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0.5,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0.5,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.85, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0.85, "desaturate": 0, "saturate": 0, "ops": [] }
          },
          "ghost": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] }
          }
        },
        "light": {
          "soft":   { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
          "solid":  { "general": {}, "text": {} },
          "outline":{ "general": {}, "border": {}, "text": {} },
          "ghost":  { "general": {}, "text": {} }
        }
      }
    },
    red:    { 
      text:'#dc2626', hover:'#b91c1c', bright:'#ef4444', base:'#fee2e2', hoverEnd:'#fecaca', 
      "factors": {
        "dark": {
          "soft": {
            // "general": { "darken": 0.30, "lighten": 0, "desaturate": 0.30, "saturate": 0, "ops": [ { "type": "darken", "amount": 0 }, { "type": "lighten", "amount": 0 }, { "type": "desaturate", "amount": 0 }, { "type": "saturate", "amount": 0 } ] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.5, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0,   "desaturate": 0,   "saturate": 0, "ops": [] }
          },
          "solid": {
            "general": { "darken": 0.24, "lighten": 0, "desaturate": 0.25, "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0, "desaturate": 0,    "saturate": 0, "ops": [] }
          },
          "outline": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0.5,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0.5,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.85, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0.85, "desaturate": 0, "saturate": 0, "ops": [] }
          },
          "ghost": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] }
          }
        },
        "light": {
          "soft":   { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
          "solid":  { "general": {}, "text": {} },
          "outline":{ "general": {}, "border": {}, "text": {} },
          "ghost":  { "general": {}, "text": {} }
        }
      }
    },
    black:  { 
      text:'#111827', hover:'#000000', bright:'#4b5563', light:'#9ca3af', base:'#f3f4f6', hoverEnd:'#e5e7eb', 
      "factors": {
        "dark": {
          "soft": {
            // "general": { "darken": 0.30, "lighten": 0, "desaturate": 0.30, "saturate": 0, "ops": [ { "type": "darken", "amount": 0 }, { "type": "lighten", "amount": 0 }, { "type": "desaturate", "amount": 0 }, { "type": "saturate", "amount": 0 } ] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.5, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0,   "desaturate": 0,   "saturate": 0, "ops": [] }
          },
          "solid": {
            // "general": { "darken": 0.24, "lighten": 0, "desaturate": 0.25, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.5, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 1, "desaturate": 0,    "saturate": 0, "ops": [] }
          },
          "outline": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0.5,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0.5,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.95, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0.95, "desaturate": 0, "saturate": 0, "ops": [] }
          },
          "ghost": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] }
          }
        },
        "light": {
          "soft":   { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
          "solid":  { "general": {}, "text": {} },
          "outline":{ "general": {}, "border": {}, "text": {} },
          "ghost":  { "general": {}, "text": {} }
        }
      }
    },
    gray:   { 
      text:'#4b5563', hover:'#1f2937', bright:'#9ca3af', base:'#e5e7eb', hoverEnd:'#d1d5db', 
      "factors": {
        "dark": {
          "soft": {
            // "general": { "darken": 0.30, "lighten": 0, "desaturate": 0.30, "saturate": 0, "ops": [ { "type": "darken", "amount": 0 }, { "type": "lighten", "amount": 0 }, { "type": "desaturate", "amount": 0 }, { "type": "saturate", "amount": 0 } ] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.5, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0,   "desaturate": 0,   "saturate": 0, "ops": [] }
          },
          "solid": {
            "general": { "darken": 0.24, "lighten": 0, "desaturate": 0.25, "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0, "desaturate": 0,    "saturate": 0, "ops": [] }
          },
          "outline": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0.5,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0.5,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0, "lighten": 0.9, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0.85, "desaturate": 0, "saturate": 0, "ops": [] }
          },
          "ghost": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] }
          }
        },
        "light": {
          "soft":   { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
          "solid":  { "general": {}, "text": {} },
          "outline":{ "general": {}, "border": {}, "text": {} },
          "ghost":  { "general": {}, "text": {} }
        }
      }
    },
    violet: { 
      text:'#7c3aed', hover:'#6d28d9', bright:'#8b5cf6', light:'#a78bfa', base:'#ede9fe', hoverEnd:'#ddd6fe', 
      "factors": {
        "dark": {
          "soft": {
            // "general": { "darken": 0.30, "lighten": 0, "desaturate": 0.30, "saturate": 0, "ops": [ { "type": "darken", "amount": 0 }, { "type": "lighten", "amount": 0 }, { "type": "desaturate", "amount": 0 }, { "type": "saturate", "amount": 0 } ] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.5, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0,   "desaturate": 0,   "saturate": 0, "ops": [] }
          },
          "solid": {
            "general": { "darken": 0.24, "lighten": 0, "desaturate": 0.25, "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0, "desaturate": 0,    "saturate": 0, "ops": [] }
          },
          "outline": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0.5,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0.5,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.85, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0.85, "desaturate": 0, "saturate": 0, "ops": [] }
          },
          "ghost": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] }
          }
        },
        "light": {
          "soft":   { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
          "solid":  { "general": {}, "text": {} },
          "outline":{ "general": {}, "border": {}, "text": {} },
          "ghost":  { "general": {}, "text": {} }
        }
      }
    },
    pink:   { 
      text:'#db2777', hover:'#be185d', bright:'#ec4899', light:'#f9a8d4', base:'#fce7f3', hoverEnd:'#fbcfe8', 
      "factors": {
        "dark": {
          "soft": {
            // "general": { "darken": 0.30, "lighten": 0, "desaturate": 0.30, "saturate": 0, "ops": [ { "type": "darken", "amount": 0 }, { "type": "lighten", "amount": 0 }, { "type": "desaturate", "amount": 0 }, { "type": "saturate", "amount": 0 } ] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.5, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0,   "desaturate": 0,   "saturate": 0, "ops": [] }
          },
          "solid": {
            "general": { "darken": 0.24, "lighten": 0, "desaturate": 0.25, "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0, "desaturate": 0,    "saturate": 0, "ops": [] }
          },
          "outline": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0.5,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0.5,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.85, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0.85, "desaturate": 0, "saturate": 0, "ops": [] }
          },
          "ghost": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] }
          }
        },
        "light": {
          "soft":   { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
          "solid":  { "general": {}, "text": {} },
          "outline":{ "general": {}, "border": {}, "text": {} },
          "ghost":  { "general": {}, "text": {} }
        }
      } 
    },
    neutral:{ 
      text:'#525252', hover:'#1f2937', bright:'#9ca3af', base:'#f5f5f5', hoverEnd:'#e5e5e5', 
      "factors": {
        "dark": {
          "soft": {
            // "general": { "darken": 0.30, "lighten": 0, "desaturate": 0.30, "saturate": 0, "ops": [ { "type": "darken", "amount": 0 }, { "type": "lighten", "amount": 0 }, { "type": "desaturate", "amount": 0 }, { "type": "saturate", "amount": 0 } ] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.5, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0,   "desaturate": 0,   "saturate": 0, "ops": [] }
          },
          "solid": {
            "general": { "darken": 0.24, "lighten": 0, "desaturate": 0.25, "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0, "desaturate": 0,    "saturate": 0, "ops": [] }
          },
          "outline": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0.5,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0.5,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.85, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0.85, "desaturate": 0, "saturate": 0, "ops": [] }
          },
          "ghost": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] }
          }
        },
        "light": {
          "soft":   { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
          "solid":  { "general": {}, "text": {} },
          "outline":{ "general": {}, "border": {}, "text": {} },
          "ghost":  { "general": {}, "text": {} }
        }
      }
    },
    yellow: { 
      text:'#ca8a04', hover:'#a16207', bright:'#eab308', base:'#fef9c3', hoverEnd:'#fde68a', 
      "factors": {
        "dark": {
          "soft": {
            // "general": { "darken": 0.30, "lighten": 0, "desaturate": 0.30, "saturate": 0, "ops": [ { "type": "darken", "amount": 0 }, { "type": "lighten", "amount": 0 }, { "type": "desaturate", "amount": 0 }, { "type": "saturate", "amount": 0 } ] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.5, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0,   "desaturate": 0,   "saturate": 0, "ops": [] }
          },
          "solid": {
            "general": { "darken": 0.24, "lighten": 0, "desaturate": 0.25, "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0, "desaturate": 0,    "saturate": 0, "ops": [] }
          },
          "outline": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0.5,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0.5,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.5, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0.85, "desaturate": 0, "saturate": 0, "ops": [] }
          },
          "ghost": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] }
          }
        },
        "light": {
          "soft":   { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
          "solid":  { "general": {}, "text": {} },
          "outline":{ "general": {}, "border": {}, "text": {} },
          "ghost":  { "general": {}, "text": {} }
        }
      }
    },
    lime:   { 
      text:'#65a30d', hover:'#4d7c0f', bright:'#84cc16', base:'#ecfccb', hoverEnd:'#d9f99d', 
      "factors": {
        "dark": {
          "soft": {
            // "general": { "darken": 0.30, "lighten": 0, "desaturate": 0.30, "saturate": 0, "ops": [ { "type": "darken", "amount": 0 }, { "type": "lighten", "amount": 0 }, { "type": "desaturate", "amount": 0 }, { "type": "saturate", "amount": 0 } ] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.5, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0,   "desaturate": 0,   "saturate": 0, "ops": [] }
          },
          "solid": {
            "general": { "darken": 0.24, "lighten": 0, "desaturate": 0.25, "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0, "desaturate": 0,    "saturate": 0, "ops": [] }
          },
          "outline": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0.5,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0.5,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.85, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0.85, "desaturate": 0, "saturate": 0, "ops": [] }
          },
          "ghost": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] }
          }
        },
        "light": {
          "soft":   { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
          "solid":  { "general": {}, "text": {} },
          "outline":{ "general": {}, "border": {}, "text": {} },
          "ghost":  { "general": {}, "text": {} }
        }
      }
    },
    emerald:{ 
      text:'#059669', hover:'#047857', bright:'#10b981', base:'#d1fae5', hoverEnd:'#a7f3d0', 
      "factors": {
        "dark": {
          "soft": {
            // "general": { "darken": 0.30, "lighten": 0, "desaturate": 0.30, "saturate": 0, "ops": [ { "type": "darken", "amount": 0 }, { "type": "lighten", "amount": 0 }, { "type": "desaturate", "amount": 0 }, { "type": "saturate", "amount": 0 } ] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.5, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0,   "desaturate": 0,   "saturate": 0, "ops": [] }
          },
          "solid": {
            "general": { "darken": 0.24, "lighten": 0, "desaturate": 0.25, "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0, "desaturate": 0,    "saturate": 0, "ops": [] }
          },
          "outline": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0.5,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0.5,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.85, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0.85, "desaturate": 0, "saturate": 0, "ops": [] }
          },
          "ghost": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] }
          }
        },
        "light": {
          "soft":   { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
          "solid":  { "general": {}, "text": {} },
          "outline":{ "general": {}, "border": {}, "text": {} },
          "ghost":  { "general": {}, "text": {} }
        }
      }
    },
    teal:   { 
      text:'#0d9488', hover:'#0f766e', bright:'#14b8a6', base:'#ccfbf1', hoverEnd:'#99f6e4', 
      "factors": {
        "dark": {
          "soft": {
            // "general": { "darken": 0.30, "lighten": 0, "desaturate": 0.30, "saturate": 0, "ops": [ { "type": "darken", "amount": 0 }, { "type": "lighten", "amount": 0 }, { "type": "desaturate", "amount": 0 }, { "type": "saturate", "amount": 0 } ] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.5, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0,   "desaturate": 0,   "saturate": 0, "ops": [] }
          },
          "solid": {
            "general": { "darken": 0.24, "lighten": 0, "desaturate": 0.25, "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0, "desaturate": 0,    "saturate": 0, "ops": [] }
          },
          "outline": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0.5,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0.5,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.85, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0.85, "desaturate": 0, "saturate": 0, "ops": [] }
          },
          "ghost": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] }
          }
        },
        "light": {
          "soft":   { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
          "solid":  { "general": {}, "text": {} },
          "outline":{ "general": {}, "border": {}, "text": {} },
          "ghost":  { "general": {}, "text": {} }
        }
      }
    },
    cyan:   { 
      text:'#0891b2', hover:'#0e7490', bright:'#06b6d4', base:'#cffafe', hoverEnd:'#a5f3fc', 
      "factors": {
        "dark": {
          "soft": {
            // "general": { "darken": 0.30, "lighten": 0, "desaturate": 0.30, "saturate": 0, "ops": [ { "type": "darken", "amount": 0 }, { "type": "lighten", "amount": 0 }, { "type": "desaturate", "amount": 0 }, { "type": "saturate", "amount": 0 } ] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.5, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0,   "desaturate": 0,   "saturate": 0, "ops": [] }
          },
          "solid": {
            "general": { "darken": 0.24, "lighten": 0, "desaturate": 0.25, "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0, "desaturate": 0,    "saturate": 0, "ops": [] }
          },
          "outline": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0.5,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0.5,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.85, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0.85, "desaturate": 0, "saturate": 0, "ops": [] }
          },
          "ghost": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] }
          }
        },
        "light": {
          "soft":   { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
          "solid":  { "general": {}, "text": {} },
          "outline":{ "general": {}, "border": {}, "text": {} },
          "ghost":  { "general": {}, "text": {} }
        }
      }
    },
    sky:    { 
      text:'#0284c7', hover:'#0369a1', bright:'#0ea5e9', base:'#e0f2fe', hoverEnd:'#bae6fd', 
      "factors": {
        "dark": {
          "soft": {
            // "general": { "darken": 0.30, "lighten": 0, "desaturate": 0.30, "saturate": 0, "ops": [ { "type": "darken", "amount": 0 }, { "type": "lighten", "amount": 0 }, { "type": "desaturate", "amount": 0 }, { "type": "saturate", "amount": 0 } ] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.5, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0,   "desaturate": 0,   "saturate": 0, "ops": [] }
          },
          "solid": {
            "general": { "darken": 0.24, "lighten": 0, "desaturate": 0.25, "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0, "desaturate": 0,    "saturate": 0, "ops": [] }
          },
          "outline": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0.5,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0.5,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.85, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0.85, "desaturate": 0, "saturate": 0, "ops": [] }
          },
          "ghost": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] }
          }
        },
        "light": {
          "soft":   { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
          "solid":  { "general": {}, "text": {} },
          "outline":{ "general": {}, "border": {}, "text": {} },
          "ghost":  { "general": {}, "text": {} }
        }
      }
    },
    indigo: { 
      text:'#4f46e5', hover:'#4338ca', bright:'#6366f1', light:'#a5b4fc', base:'#e0e7ff', hoverEnd:'#c7d2fe', 
      "factors": {
        "dark": {
          "soft": {
            // "general": { "darken": 0.30, "lighten": 0, "desaturate": 0.30, "saturate": 0, "ops": [ { "type": "darken", "amount": 0 }, { "type": "lighten", "amount": 0 }, { "type": "desaturate", "amount": 0 }, { "type": "saturate", "amount": 0 } ] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.5, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0,   "desaturate": 0,   "saturate": 0, "ops": [] }
          },
          "solid": {
            "general": { "darken": 0.24, "lighten": 0, "desaturate": 0.25, "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0, "desaturate": 0,    "saturate": 0, "ops": [] }
          },
          "outline": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0.5,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0.5,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.85, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0.85, "desaturate": 0, "saturate": 0, "ops": [] }
          },
          "ghost": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] }
          }
        },
        "light": {
          "soft":   { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
          "solid":  { "general": {}, "text": {} },
          "outline":{ "general": {}, "border": {}, "text": {} },
          "ghost":  { "general": {}, "text": {} }
        }
      }
    },
    fuchsia:{ 
      text:'#c026d3', hover:'#a21caf', bright:'#d946ef', base:'#fae8ff', hoverEnd:'#f5d0fe', 
      "factors": {
        "dark": {
          "soft": {
            // "general": { "darken": 0.30, "lighten": 0, "desaturate": 0.30, "saturate": 0, "ops": [ { "type": "darken", "amount": 0 }, { "type": "lighten", "amount": 0 }, { "type": "desaturate", "amount": 0 }, { "type": "saturate", "amount": 0 } ] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.5, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0,   "desaturate": 0,   "saturate": 0, "ops": [] }
          },
          "solid": {
            "general": { "darken": 0.24, "lighten": 0, "desaturate": 0.25, "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0, "desaturate": 0,    "saturate": 0, "ops": [] }
          },
          "outline": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0.5,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0.5,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.5, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0.85, "desaturate": 0, "saturate": 0, "ops": [] }
          },
          "ghost": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] }
          }
        },
        "light": {
          "soft":   { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
          "solid":  { "general": {}, "text": {} },
          "outline":{ "general": {}, "border": {}, "text": {} },
          "ghost":  { "general": {}, "text": {} }
        }
      }
    },
    rose:   { 
      text:'#e11d48', hover:'#be123c', bright:'#f43f5e', base:'#ffe4e6', hoverEnd:'#fecdd3', 
      "factors": {
        "dark": {
          "soft": {
            // "general": { "darken": 0.30, "lighten": 0, "desaturate": 0.30, "saturate": 0, "ops": [ { "type": "darken", "amount": 0 }, { "type": "lighten", "amount": 0 }, { "type": "desaturate", "amount": 0 }, { "type": "saturate", "amount": 0 } ] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.5, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0,   "desaturate": 0,   "saturate": 0, "ops": [] }
          },
          "solid": {
            "general": { "darken": 0.24, "lighten": 0, "desaturate": 0.25, "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0, "desaturate": 0,    "saturate": 0, "ops": [] }
          },
          "outline": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0.5,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0.5,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.95, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0.95, "desaturate": 0, "saturate": 0, "ops": [] }
          },
          "ghost": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] }
          }
        },
        "light": {
          "soft":   { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
          "solid":  { "general": {}, "text": {} },
          "outline":{ "general": {}, "border": {}, "text": {} },
          "ghost":  { "general": {}, "text": {} }
        }
      }
    },
    slate:  { 
      text:'#475569', hover:'#1e293b', bright:'#94a3b8', base:'#e2e8f0', hoverEnd:'#cbd5e1', 
      "factors": {
        "dark": {
          "soft": {
            // "general": { "darken": 0.30, "lighten": 0, "desaturate": 0.30, "saturate": 0, "ops": [ { "type": "darken", "amount": 0 }, { "type": "lighten", "amount": 0 }, { "type": "desaturate", "amount": 0 }, { "type": "saturate", "amount": 0 } ] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.5, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0,   "desaturate": 0,   "saturate": 0, "ops": [] }
          },
          "solid": {
            "general": { "darken": 0.24, "lighten": 0, "desaturate": 0.25, "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0, "desaturate": 0,    "saturate": 0, "ops": [] }
          },
          "outline": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0.5,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0.5,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0, "lighten": 0.9, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0.85, "desaturate": 0, "saturate": 0, "ops": [] }
          },
          "ghost": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] }
          }
        },
        "light": {
          "soft":   { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
          "solid":  { "general": {}, "text": {} },
          "outline":{ "general": {}, "border": {}, "text": {} },
          "ghost":  { "general": {}, "text": {} }
        }
      }
    },
    zinc:   { 
      text:'#52525b', hover:'#27272a', bright:'#a1a1aa', base:'#e4e4e7', hoverEnd:'#d4d4d8', 
      "factors": {
        "dark": {
          "soft": {
            // "general": { "darken": 0.30, "lighten": 0, "desaturate": 0.30, "saturate": 0, "ops": [ { "type": "darken", "amount": 0 }, { "type": "lighten", "amount": 0 }, { "type": "desaturate", "amount": 0 }, { "type": "saturate", "amount": 0 } ] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.5, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0,   "desaturate": 0,   "saturate": 0, "ops": [] }
          },
          "solid": {
            "general": { "darken": 0.24, "lighten": 0, "desaturate": 0.25, "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0, "desaturate": 0,    "saturate": 0, "ops": [] }
          },
          "outline": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0.5,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0.5,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0, "lighten": 0.9, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0.85, "desaturate": 0, "saturate": 0, "ops": [] }
          },
          "ghost": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] }
          }
        },
        "light": {
          "soft":   { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
          "solid":  { "general": {}, "text": {} },
          "outline":{ "general": {}, "border": {}, "text": {} },
          "ghost":  { "general": {}, "text": {} }
        }
      }
    },
    stone:  { 
      text:'#57534e', hover:'#292524', bright:'#a8a29e', base:'#e7e5e4', hoverEnd:'#d6d3d1', 
      "factors": {
        "dark": {
          "soft": {
            // "general": { "darken": 0.30, "lighten": 0, "desaturate": 0.30, "saturate": 0, "ops": [ { "type": "darken", "amount": 0 }, { "type": "lighten", "amount": 0 }, { "type": "desaturate", "amount": 0 }, { "type": "saturate", "amount": 0 } ] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0.20, "lighten": 0.5, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0,   "desaturate": 0,   "saturate": 0, "ops": [] }
          },
          "solid": {
            "general": { "darken": 0.24, "lighten": 0, "desaturate": 0.25, "saturate": 0, "ops": [] },
            "text":    { "darken": 0,    "lighten": 0, "desaturate": 0,    "saturate": 0, "ops": [] }
          },
          "outline": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0.5,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0.5,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0, "lighten": 0.9, "desaturate": 0,   "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0.5, "desaturate": 0, "saturate": 0, "ops": [] }
          },
          "ghost": {
            // "general": { "darken": 0, "lighten": 0, "desaturate": 0, "saturate": 0, "ops": [] },
            "start":   { "darken": 0.85, "lighten": 0,   "desaturate": 0.5, "saturate": 0, "ops": [] },
            "end":     { "darken": 0.7,  "lighten": 0,   "desaturate": 0.8, "saturate": 0, "ops": [] },
            "border":  { "darken": 0, "lighten": 0.5, "desaturate": 0, "saturate": 0, "ops": [] },
            "text":    { "darken": 0, "lighten": 0.5, "desaturate": 0, "saturate": 0, "ops": [] }
          }
        },
        "light": {
          "soft":   { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
          "solid":  { "general": {}, "text": {} },
          "outline":{ "general": {}, "border": {}, "text": {} },
          "ghost":  { "general": {}, "text": {} }
        }
      }
    },
  }[key]
  if (!styles) return null
  if (props.appearance === 'soft'){
    const base = isDark.value
      ? { color: applyFor(styles,'soft','text','#e5e7eb'), borderColor: applyFor(styles,'soft','border','#334155'), background: `linear-gradient(135deg, ${applyFor(styles,'soft','start', styles.base)} 0%, ${applyFor(styles,'soft','end', styles.hover)} 100%)` }
      : { color: '#4b5563', borderColor: '#d5dce5', backgroundImage: `linear-gradient(135deg, #ffffff 0%, ${styles.base} 100%)` }
    if (hovering.value) return isDark.value
      ? { color: applyFor(styles,'soft','text','#ffffff'), borderColor: applyFor(styles,'soft','border','#475569'), background: `linear-gradient(135deg, ${applyFor(styles,'soft','start', styles.hover)} 0%, ${applyFor(styles,'soft','end', styles.text)} 100%)` }
      : { color: '#000000', borderColor: '#a5acb7', backgroundImage: `linear-gradient(135deg, ${styles.base} 0%, ${styles.hoverEnd} 100%)` }
    return base
  }
  if (props.appearance === 'outline'){
    const base = isDark.value
      ? {
          color: applyFor(styles,'outline','text', (key === 'black' ? '#e5e7eb' : styles.text)),
          borderColor: applyFor(styles,'outline','border', (key === 'black' ? '#9ca3af' : styles.text))
        }
      : { color: styles.text, borderColor: styles.text }
    if (hovering.value) return isDark.value
      ? {
          color: applyFor(styles,'outline','text', (key === 'black' ? '#ffffff' : styles.hover)),
          borderColor: applyFor(styles,'outline','border', (key === 'black' ? '#e5e7eb' : styles.hover)),
          background: `linear-gradient(135deg, ${applyFor(styles,'outline','start', '#1e293b')} 0%, ${applyFor(styles,'outline','end', styles.hover)} 100%)`
        }
      : { color: styles.hover, borderColor: styles.hover, backgroundImage: `linear-gradient(135deg, #ffffff 0%, ${styles.base} 100%)` }
    return base
  }
  if (props.appearance === 'ghost'){
    const base = isDark.value
      ? { color: applyFor(styles,'ghost','text', (key === 'black' ? '#9ca3af' : styles.text)), boxShadow: 'none', '--ant-btn-shadow': 'none', '--ant-btn-box-shadow': 'none', '--ant-btn-focus-shadow': 'none' }
      : { color: styles.text, boxShadow: 'none', '--ant-btn-shadow': 'none', '--ant-btn-box-shadow': 'none', '--ant-btn-focus-shadow': 'none' }
    if (hovering.value) return isDark.value
      ? { color: applyFor(styles,'ghost','text', (key === 'black' ? '#e5e7eb' : styles.hover)), background: `linear-gradient(135deg, ${applyFor(styles,'ghost','start', '#1e293b')} 0%, ${applyFor(styles,'ghost','end', styles.hover)} 100%)`, boxShadow: 'none', '--ant-btn-shadow': 'none', '--ant-btn-box-shadow': 'none', '--ant-btn-focus-shadow': 'none' }
      : { color: styles.hover, backgroundImage: `linear-gradient(135deg, #ffffff 0%, ${styles.base} 100%)`, boxShadow: 'none', '--ant-btn-shadow': 'none', '--ant-btn-box-shadow': 'none', '--ant-btn-focus-shadow': 'none' }
    return base
  }
  if (props.appearance === 'solid'){
    const neutralTones = ['neutral','gray','slate','zinc','stone','black']
    const filterHover = key === 'black' ? 'brightness(1.15) contrast(1.2)' : (neutralTones.includes(key) ? 'brightness(1.08) contrast(1.08)' : 'saturate(1.25) brightness(1.06)')
    if (hovering.value) {
      const highlightKeys = ['black','pink','violet','indigo']
      if (isDark.value) {
        const baseStart = styles.light ? (styles.bright || styles.light) : (styles.bright || styles.text)
        const startHex = applyFor(styles,'solid','start', adjustDarkWithStyles(styles, baseStart))
        const midHex = applyFor(styles,'solid','start', adjustDarkWithStyles(styles, styles.bright || styles.text))
        const endHex = applyFor(styles,'solid','end', adjustDarkWithStyles(styles, styles.hover))
        const bg = highlightKeys.includes(key)
          ? `linear-gradient(135deg, ${startHex} 0%, ${midHex} 40%, ${endHex} 100%)`
          : `linear-gradient(135deg, ${midHex} 0%, ${endHex} 100%)`
        return { color: applyFor(styles,'solid','text','#ffffff'), background: bg, filter: 'saturate(0.75) brightness(0.94) contrast(0.98)' }
      }
      const bg = highlightKeys.includes(key)
        ? `linear-gradient(135deg, ${styles.light || styles.bright} 0%, ${styles.bright} 40%, ${styles.hover} 100%)`
        : `linear-gradient(135deg, ${styles.bright} 0%, ${styles.hover} 100%)`
      return { color: '#ffffff', backgroundImage: bg, filter: filterHover }
    }
    if (isDark.value) {
      const dText = adjustDarkWithStyles(styles, styles.text)
      const dHover = adjustDarkWithStyles(styles, styles.hover)
      const startHex = applyFor(styles,'solid','start', dText)
      const endHex = applyFor(styles,'solid','end', dHover)
      return { color: applyFor(styles,'solid','text','#ffffff'), background: `linear-gradient(135deg, ${startHex} 0%, ${endHex} 100%)` }
    }
    return { color: '#ffffff', backgroundImage: `linear-gradient(135deg, ${styles.text} 0%, ${styles.hover} 100%)` }
  }
  return null
})

const hovering = ref(false)
function onMouse(v){ hovering.value = v }

function mergeStyle(base, extra){
  if (!base && !extra) return null
  if (!base) return extra
  if (!extra) return base
  if (typeof base === 'string' || typeof extra === 'string') return [base, extra].filter(Boolean).join(';')
  return { ...base, ...extra }
}

function broadcastOpen(){
  window.dispatchEvent(new CustomEvent('global-popover-open', { detail: uid }))
}
function handleGlobalOpen(e){ if (e.detail !== uid) closeAll() }
onMounted(() => window.addEventListener('global-popover-open', handleGlobalOpen))
onBeforeUnmount(() => window.removeEventListener('global-popover-open', handleGlobalOpen))
watch(open, (v) => { if (v) broadcastOpen() })
const caretClass = computed(() => ['w-[15px] h-[15px] ml-2 -mt-[7px] translate-y-[1px] transition-transform duration-200 ease-out', open.value ? 'rotate-180' : 'rotate-0'].join(' '))
</script>
