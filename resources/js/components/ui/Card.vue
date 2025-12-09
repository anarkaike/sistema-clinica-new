<template>
  <div :class="['rounded-[10px] shadow-[0_1px_1px_rgba(0,0,0,0.06)]', wrapperClass]" :style="wrapperStyle">
    <div 
      v-if="title || subtitle || actions" 
      :class="['px-3 py-1.5 flex items-center justify-between bg-gradient-to-br rounded-t-[10px] overflow-hidden relative', 'border-b', headerClass, headerClickableClass]" 
      :style="headerStyle"
      data-testid="card-header"
      @click="onHeaderClick"
    >
      <div>
        <div :class="['text-sm font-bold flex items-center gap-2', headerTextClass]">
          <slot name="title">
            {{ title }}
          </slot>
        </div>
        <slot name="subtitle">
          <div v-if="subtitle" :class="[ 'text-xs', effectiveHeaderAppearance === 'solid' ? 'text-white' : 'text-neutral-500 dark:text-neutral-400' ]">
            {{ subtitle }}
          </div>
        </slot>
      </div>
      <div class="flex items-stretch gap-2">
        <slot name="actions" />
        <GlobalButton 
          v-if="collapsible" label="Alternar" onlyicon icon="ChevronDown" class="-mr-1"
          color="slate" appearance="ghost" :rotated="collapsed" data-role="card-toggle" @click="onToggleClick"
        />
        <div 
          v-if="headerIcon" :style="headerIconWrapStyle" 
          class="absolute inset-y-0 right-0 rounded-tr-[10px] flex items-center justify-center"
        >
          <Icon :name="headerIcon" class="w-4 h-4" :style="headerIconIconStyle" />
        </div>
      </div>
    </div>
    <div class="px-3 py-2 space-y-3" v-show="!collapsed || !collapsible" data-testid="card-content">
      <slot />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch, onMounted } from 'vue'
import GlobalButton from './buttons/GlobalButton.vue'
import Icon from './Icon.vue'
import { hexToRgba, lightenHex, darkenHex, saturateHex, desaturateHex } from '../../utils/color'
import { useThemeStore } from '../../stores/theme'
import { getActivePinia } from 'pinia'
 
const props = defineProps({
  title: String,
  subtitle: String,
  actions: Boolean,
  headerClass: String,
  collapsible: { type: Boolean, default: false },
  collapsedDefault: { type: Boolean, default: false },
  variant: { type: String, default: 'default' },
  variantStyle: { type: String, default: 'soft' },
  appearance: { type: String, default: '' },
  headerAppearance: { type: String, default: '' },
  headerIcon: { type: String, default: '' },
  headerIconBg: { type: Boolean, default: true },
  persistId: { type: String, default: '' },
  persistAuto: { type: Boolean, default: true },
  darkFactors: { type: Object, default: null }
})
const collapsed = ref(props.collapsedDefault)

function getPath() {
  try { return new URL(window.location.href).pathname || '' } catch { return '' }
}
function normalizeKey(s) {
  return String(s || '').toLowerCase().trim().replace(/\s+/g, '-').replace(/[^a-z0-9-_]/g, '')
}
const autoId = computed(() => props.persistAuto ? `${getPath()}:${normalizeKey(props.title || '')}` : '')
const STORE_KEY = computed(() => {
  if (!props.collapsible) return null
  const id = props.persistId || autoId.value
  return id ? `ui:card:collapsed:${id}` : null
})
try {
  const key = STORE_KEY.value
  if (key) {
    const raw = localStorage.getItem(key)
    if (raw !== null) collapsed.value = JSON.parse(raw)
  }
} catch {}
watch(collapsed, v => {
  try {
    const key = STORE_KEY.value
    if (key) localStorage.setItem(key, JSON.stringify(v))
  } catch {}
})

function toggleCollapse() { collapsed.value = !collapsed.value }
defineExpose({ toggleCollapse })

function onHeaderClick(e) {
  if (!props.collapsible) return
  if (props.actions) return
  const t = e && e.target
  if (t && t.closest && t.closest('[data-role="card-toggle"]')) return
  toggleCollapse()
}

function onToggleClick(e) {
  try { e?.stopPropagation?.() } catch {}
  toggleCollapse()
}

const headerClickableClass = computed(() => (props.collapsible && !props.actions) ? 'cursor-pointer select-none' : '')
const headerTextClass = computed(() => (effectiveHeaderAppearance.value === 'solid' ? 'text-white' : 'text-neutral-700 dark:text-neutral-200'))

const mapSolid = {
  default: 'bg-gradient-to-br from-white via-white to-neutral-50 border border-neutral-200',
  neutral: 'bg-gradient-to-br from-white via-white to-neutral-50 border border-neutral-200',
  green: 'bg-gradient-to-br from-white via-white to-green-50 border border-green-200',
  sky: 'bg-gradient-to-br from-white via-white to-sky-50 border border-sky-200',
  violet: 'bg-gradient-to-br from-white via-white to-violet-50 border border-violet-200',
  amber: 'bg-gradient-to-br from-white via-white to-amber-50 border border-amber-200',
  blue: 'bg-gradient-to-br from-white via-white to-blue-50 border border-blue-200',
  cyan: 'bg-gradient-to-br from-white via-white to-cyan-50 border border-cyan-200',
  rose: 'bg-gradient-to-br from-white via-white to-rose-50 border border-rose-200',
  red: 'bg-gradient-to-br from-white via-white to-red-50 border border-red-200',
  pink: 'bg-gradient-to-br from-white via-white to-pink-50 border border-pink-200',
  indigo: 'bg-gradient-to-br from-white via-white to-indigo-50 border border-indigo-200',
  fuchsia: 'bg-gradient-to-br from-white via-white to-fuchsia-50 border border-fuchsia-200',
  yellow: 'bg-gradient-to-br from-white via-white to-yellow-50 border border-yellow-200',
  orange: 'bg-gradient-to-br from-white via-white to-orange-50 border border-orange-200',
  lime: 'bg-gradient-to-br from-white via-white to-lime-50 border border-lime-200',
  emerald: 'bg-gradient-to-br from-white via-white to-emerald-50 border border-emerald-200',
  teal: 'bg-gradient-to-br from-white via-white to-teal-50 border border-teal-200',
  slate: 'bg-gradient-to-br from-white via-white to-slate-50 border border-slate-200',
  zinc: 'bg-gradient-to-br from-white via-white to-zinc-50 border border-zinc-200',
  stone: 'bg-gradient-to-br from-white via-white to-stone-50 border border-stone-200',
  gray: 'bg-gradient-to-br from-white via-white to-gray-50 border border-gray-200',
  black: 'bg-gradient-to-br from-neutral-600 to-neutral-900 border border-neutral-800 text-white'
}
const mapGradient = {
  default: mapSolid.default,
  neutral: 'bg-gradient-to-br from-neutral-50 to-neutral-100 border border-neutral-200',
  green: 'bg-gradient-to-br from-green-50 to-green-100 border border-green-200',
  sky: 'bg-gradient-to-br from-sky-50 to-sky-100 border border-sky-200',
  violet: 'bg-gradient-to-br from-violet-50 to-violet-100 border border-violet-200',
  amber: 'bg-gradient-to-br from-amber-50 to-amber-100 border border-amber-200',
  blue: 'bg-gradient-to-br from-blue-50 to-blue-100 border border-blue-200',
  cyan: 'bg-gradient-to-br from-cyan-50 to-cyan-100 border border-cyan-200',
  rose: 'bg-gradient-to-br from-rose-50 to-rose-100 border border-rose-200',
  red: 'bg-gradient-to-br from-red-50 to-red-100 border border-red-200',
  pink: 'bg-gradient-to-br from-pink-50 to-pink-100 border border-pink-200',
  indigo: 'bg-gradient-to-br from-indigo-50 to-indigo-100 border border-indigo-200',
  fuchsia: 'bg-gradient-to-br from-fuchsia-50 to-fuchsia-100 border border-fuchsia-200',
  yellow: 'bg-gradient-to-br from-yellow-50 to-yellow-100 border border-yellow-200',
  orange: 'bg-gradient-to-br from-orange-50 to-orange-100 border border-orange-200',
  lime: 'bg-gradient-to-br from-lime-50 to-lime-100 border border-lime-200',
  emerald: 'bg-gradient-to-br from-emerald-50 to-emerald-100 border border-emerald-200',
  teal: 'bg-gradient-to-br from-teal-50 to-teal-100 border border-teal-200',
  slate: 'bg-gradient-to-br from-slate-50 to-slate-100 border border-slate-200',
  zinc: 'bg-gradient-to-br from-zinc-50 to-zinc-100 border border-zinc-200',
  stone: 'bg-gradient-to-br from-stone-50 to-stone-100 border border-stone-200',
  gray: 'bg-gradient-to-br from-gray-50 to-gray-100 border border-gray-200',
  black: mapSolid.black
}
const mapSoft = {
  default: mapSolid.default,
  neutral: 'bg-gradient-to-br from-white to-neutral-100 border border-neutral-200',
  green: 'bg-gradient-to-br from-white to-green-100 border border-green-200',
  sky: 'bg-gradient-to-br from-white to-sky-100 border border-sky-200',
  violet: 'bg-gradient-to-br from-white to-violet-100 border border-violet-200',
  amber: 'bg-gradient-to-br from-white to-amber-100 border border-amber-200',
  blue: 'bg-gradient-to-br from-white to-blue-100 border border-blue-200',
  cyan: 'bg-gradient-to-br from-white to-cyan-100 border border-cyan-200',
  rose: 'bg-gradient-to-br from-white to-rose-100 border border-rose-200',
  red: 'bg-gradient-to-br from-white to-red-100 border border-red-200',
  pink: 'bg-gradient-to-br from-white to-pink-100 border border-pink-200',
  indigo: 'bg-gradient-to-br from-white to-indigo-100 border border-indigo-200',
  fuchsia: 'bg-gradient-to-br from-white to-fuchsia-100 border border-fuchsia-200',
  yellow: 'bg-gradient-to-br from-white to-yellow-100 border border-yellow-200',
  orange: 'bg-gradient-to-br from-white to-orange-100 border border-orange-200',
  lime: 'bg-gradient-to-br from-white to-lime-100 border border-lime-200',
  emerald: 'bg-gradient-to-br from-white to-emerald-100 border border-emerald-200',
  teal: 'bg-gradient-to-br from-white to-teal-100 border border-teal-200',
  slate: 'bg-gradient-to-br from-white to-slate-100 border border-slate-200',
  zinc: 'bg-gradient-to-br from-white to-zinc-100 border border-zinc-200',
  stone: 'bg-gradient-to-br from-white to-stone-100 border border-stone-200',
  gray: 'bg-gradient-to-br from-white to-gray-100 border border-gray-200',
  black: 'bg-gradient-to-br from-white via-white to-neutral-100 border border-neutral-300'
}

const effectiveAppearance = computed(() => (props.appearance || props.variantStyle || 'soft'))
const effectiveHeaderAppearance = computed(() => (props.headerAppearance || effectiveAppearance.value))
let theme = null
const localIsDark = ref(false)
onMounted(() => { localIsDark.value = typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : false })
if (getActivePinia()) { theme = useThemeStore() }
const isDark = computed(() => theme ? theme.isDark : localIsDark.value)
const key = computed(() => (props.variant === 'purple') ? 'violet' : props.variant)
const styles = computed(() => ({
  default:{ 
    text:'#525252', hover:'#1f2937', bright:'#9ca3af', base:'#f5f5f5', hoverEnd:'#e5e5e5', 
    "factors": {
      "dark": {
        "soft":   { "general": {"darken":0.70,"desaturate":0.65}, "start": {"darken":0.85,"desaturate":0.70}, "end": {"darken":0.85,"desaturate":0.70}, "border": {"darken":0.45}, "text": {} },
        "solid":  { "general": {"darken":0.24,"desaturate":0.25}, "start": {"darken":0.24}, "end": {"darken":0.24,"desaturate":0.25}, "border": {"darken":0.20}, "text": {} },
        "outline":{ "general": {}, "start": {}, "end": {}, "border": {"darken":0.12}, "text": {} },
        "ghost":  { "general": {}, "start": {}, "end": {}, "border": {"darken":0.10}, "text": {} }
      },
      "light": {
        "soft":   { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
        "solid":  { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
        "outline":{ "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
        "ghost":  { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} }
      }
    }
  },
  green:  { text:'#16a34a', hover:'#15803d', bright:'#22c55e', base:'#dcfce7', hoverEnd:'#bbf7d0' },
  blue:   { 
    text:'#2563eb', hover:'#1d4ed8', bright:'#0a66fc', base:'#dbeafe', hoverEnd:'#bfdbfe', 
    "factors": {
      "dark": {
        "soft":   { "general": {"darken":0.35,"desaturate":0.40}, "start": {"darken":0.45,"desaturate":0.45}, "end": {"darken":0.45,"desaturate":0.45}, "border": {"darken":0.20}, "text": {} },
        "solid":  { "general": {"darken":0.24,"lighten":0,"desaturate":0.25,"saturate":0,"ops":[]}, "start": {"darken":0.24}, "end": {"darken":0.24,"desaturate":0.25}, "border": {"darken":0.20}, "text": {} },
        "outline":{ "general": {}, "start": {}, "end": {}, "border": {"darken":0.12}, "text": {} },
        "ghost":  { "general": {}, "start": {}, "end": {}, "border": {"darken":0.10}, "text": {} }
      },
      "light": {
        "soft":   { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
        "solid":  { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
        "outline":{ "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
        "ghost":  { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} }
      }
    }
  },
  amber:  { 
    text:'#f59e0b', hover:'#d97706', bright:'#f59e0b', base:'#fef3c7', hoverEnd:'#fde68a', 
    "factors": {
      "dark": {
        "soft":   { "general": {"darken":0.40,"desaturate":0.50}, "start": {"darken":0.50,"desaturate":0.55}, "end": {"darken":0.50,"desaturate":0.55}, "border": {"darken":0.24}, "text": {} },
        "solid":  { "general": {"darken":0.24,"lighten":0,"desaturate":0.25,"saturate":0,"ops":[]}, "start": {"darken":0.24}, "end": {"darken":0.24,"desaturate":0.25}, "border": {"darken":0.20}, "text": {} },
        "outline":{ "general": {}, "start": {}, "end": {}, "border": {"darken":0.12}, "text": {} },
        "ghost":  { "general": {}, "start": {}, "end": {}, "border": {"darken":0.10}, "text": {} }
      },
      "light": {
        "soft":   { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
        "solid":  { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
        "outline":{ "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
        "ghost":  { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} }
      }
    }
  },
  orange: { 
    text:'#ea580c', hover:'#c2410c', bright:'#f97316', base:'#ffedd5', hoverEnd:'#fed7aa', 
    "factors": {
      "dark": {
        "soft":   { "general": {"darken":0.42,"desaturate":0.55}, "start": {"darken":0.52,"desaturate":0.60}, "end": {"darken":0.52,"desaturate":0.60}, "border": {"darken":0.24}, "text": {} },
        "solid":  { "general": {"darken":0.24,"lighten":0,"desaturate":0.25,"saturate":0,"ops":[]}, "start": {"darken":0.24}, "end": {"darken":0.24,"desaturate":0.25}, "border": {"darken":0.20}, "text": {} },
        "outline":{ "general": {}, "start": {}, "end": {}, "border": {"darken":0.12}, "text": {} },
        "ghost":  { "general": {}, "start": {}, "end": {}, "border": {"darken":0.10}, "text": {} }
      },
      "light": {
        "soft":   { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
        "solid":  { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
        "outline":{ "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
        "ghost":  { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} }
      }
    }
  },
  red:    { 
    text:'#dc2626', hover:'#b91c1c', bright:'#ef4444', base:'#fee2e2', hoverEnd:'#fecaca', 
    "factors": {
      "dark": {
        "soft":   { "general": {"darken":0.42,"desaturate":0.55}, "start": {"darken":0.52,"desaturate":0.65}, "end": {"darken":0.52,"desaturate":0.65}, "border": {"darken":0.26}, "text": {} },
        "solid":  { "general": {"darken":0.24,"lighten":0,"desaturate":0.25,"saturate":0,"ops":[]}, "start": {"darken":0.24}, "end": {"darken":0.24,"desaturate":0.25}, "border": {"darken":0.20}, "text": {} },
        "outline":{ "general": {}, "start": {}, "end": {}, "border": {"darken":0.12}, "text": {} },
        "ghost":  { "general": {}, "start": {}, "end": {}, "border": {"darken":0.10}, "text": {} }
      },
      "light": {
        "soft":   { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
        "solid":  { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
        "outline":{ "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
        "ghost":  { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} }
      }
    }
  },
  black:  { text:'#111827', hover:'#000000', bright:'#4b5563', light:'#9ca3af', base:'#f3f4f6', hoverEnd:'#e5e7eb' },
  gray:   { text:'#4b5563', hover:'#1f2937', bright:'#9ca3af', base:'#e5e7eb', hoverEnd:'#d1d5db' },
  violet: { text:'#7c3aed', hover:'#6d28d9', bright:'#8b5cf6', light:'#a78bfa', base:'#ede9fe', hoverEnd:'#ddd6fe' },
  pink:   { text:'#db2777', hover:'#be185d', bright:'#ec4899', light:'#f9a8d4', base:'#fce7f3', hoverEnd:'#fbcfe8' },
  neutral:{ text:'#525252', hover:'#1f2937', bright:'#9ca3af', base:'#f5f5f5', hoverEnd:'#e5e5e5' },
  yellow: { text:'#ca8a04', hover:'#a16207', bright:'#eab308', base:'#fef9c3', hoverEnd:'#fde68a' },
  lime:   { text:'#65a30d', hover:'#4d7c0f', bright:'#84cc16', base:'#ecfccb', hoverEnd:'#d9f99d' },
  emerald:{ text:'#059669', hover:'#047857', bright:'#10b981', base:'#d1fae5', hoverEnd:'#a7f3d0' },
  teal:   { text:'#0d9488', hover:'#0f766e', bright:'#14b8a6', base:'#ccfbf1', hoverEnd:'#99f6e4' },
  cyan:   { text:'#0891b2', hover:'#0e7490', bright:'#06b6d4', base:'#cffafe', hoverEnd:'#a5f3fc' },
  sky:    { text:'#0284c7', hover:'#0369a1', bright:'#0ea5e9', base:'#e0f2fe', hoverEnd:'#bae6fd' },
  indigo: { text:'#4f46e5', hover:'#4338ca', bright:'#6366f1', light:'#a5b4fc', base:'#e0e7ff', hoverEnd:'#c7d2fe' },
  fuchsia:{ text:'#c026d3', hover:'#a21caf', bright:'#d946ef', base:'#fae8ff', hoverEnd:'#f5d0fe' },
  rose:   { text:'#e11d48', hover:'#be123c', bright:'#f43f5e', base:'#ffe4e6', hoverEnd:'#fecdd3' },
  slate:  { text:'#475569', hover:'#1e293b', bright:'#94a3b8', base:'#e2e8f0', hoverEnd:'#cbd5e1' },
  zinc:   { text:'#52525b', hover:'#27272a', bright:'#a1a1aa', base:'#e4e4e7', hoverEnd:'#d4d4d8' },
  stone:  { text:'#57534e', hover:'#292524', bright:'#a8a29e', base:'#e7e5e4', hoverEnd:'#d6d3d1' },
}[key.value]))
/*
{
  "factors": {
    "dark": {
      "soft":   { "general": {"darken":0.30,"lighten":0,"desaturate":0.30,"saturate":0,"ops":[]}, "start": {"darken":0.30}, "end": {"darken":0.30,"desaturate":0.30}, "border": {"darken":0.18}, "text": {} },
      "solid":  { "general": {"darken":0.24,"lighten":0,"desaturate":0.25,"saturate":0,"ops":[]}, "start": {"darken":0.24}, "end": {"darken":0.24,"desaturate":0.25}, "border": {"darken":0.20}, "text": {} },
      "outline":{ "general": {}, "start": {}, "end": {}, "border": {"darken":0.12}, "text": {} },
      "ghost":  { "general": {}, "start": {}, "end": {}, "border": {"darken":0.10}, "text": {} }
    },
    "light": {
      "soft":   { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
      "solid":  { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
      "outline":{ "general": {}, "start": {}, "end": {}, "border": {}, "text": {} },
      "ghost":  { "general": {}, "start": {}, "end": {}, "border": {}, "text": {} }
    }
  }
}
*/

function themeKey(){ return isDark.value ? 'dark' : 'light' }
function applyOps(hex, spec){
  if (!spec) return hex
  const { r,g,b } = (function(){
    const h = String(hex || '').replace('#','')
    const v = h.length === 3 ? h.split('').map(x => x+x).join('') : h
    return { r: parseInt(v.slice(0,2),16), g: parseInt(v.slice(2,4),16), b: parseInt(v.slice(4,6),16) }
  })()
  function rgbToHsl(r,g,b){
    r/=255; g/=255; b/=255
    const max=Math.max(r,g,b), min=Math.min(r,g,b)
    let h,s; const l=(max+min)/2
    if(max===min){ h=0; s=0 } else {
      const d=max-min
      s=l>0.5? d/(2-max-min) : d/(max+min)
      switch(max){ case r: h=(g-b)/d + (g<b?6:0); break; case g: h=(b-r)/d + 2; break; default: h=(r-g)/d + 4 }
      h/=6
    }
    return { h, s, l }
  }
  function hslToHex(h,s,l){
    function hue2rgb(p,q,t){ if(t<0) t+=1; if(t>1) t-=1; if(t<1/6) return p+(q-p)*6*t; if(t<1/2) return q; if(t<2/3) return p+(q-p)*(2/3 - t)*6; return p }
    let rr,gg,bb
    if(s===0){ rr=gg=bb=l } else {
      const q=l<0.5? l*(1+s) : l+s - l*s
      const p=2*l - q
      rr=hue2rgb(p,q,h+1/3)
      gg=hue2rgb(p,q,h)
      bb=hue2rgb(p,q,h-1/3)
    }
    const toHex=v=>{ const x=Math.round(v*255).toString(16).padStart(2,'0'); return x }
    return `#${toHex(rr)}${toHex(gg)}${toHex(bb)}`
  }
  let { h,s,l } = rgbToHsl(r,g,b)
  const darken = spec.darken ?? 0
  const lighten = spec.lighten ?? 0
  const desaturate = spec.desaturate ?? 0
  const saturate = spec.saturate ?? 0
  s = Math.max(0, Math.min(1, s * (1 - desaturate)))
  s = Math.max(0, Math.min(1, s * (1 + saturate)))
  l = Math.max(0, Math.min(1, l * (1 - darken)))
  l = Math.max(0, Math.min(1, l * (1 + lighten)))
  return hslToHex(h,s,l)
}

const DEFAULT_DARK_FACTORS = {
  soft:   { general: { darken: 0.50, desaturate: 0.50 }, start: { darken: 0.60, desaturate: 0.60 }, end: { darken: 0.60, desaturate: 0.60 }, border: { darken: 0.30 }, text: {} },
  solid:  { general: { darken: 0.24, desaturate: 0.25 }, start: { darken: 0.24 }, end: { darken: 0.24, desaturate: 0.25 }, border: { darken: 0.20 }, text: {} },
  outline:{ general: { darken: 0.50, desaturate: 0.50 }, start: { darken: 0.60, desaturate: 0.60 }, end: { darken: 0.60, desaturate: 0.60 }, border: { darken: 0.30 }, text: {} },
  ghost:  { general: { darken: 0.50, desaturate: 0.50 }, start: { darken: 0.60, desaturate: 0.60 }, end: { darken: 0.60, desaturate: 0.60 }, border: { darken: 0.30 }, text: {} },
}

function resolveSpec(stylesObj, appearance, target){
  const theme = themeKey()
  const sGeneral = stylesObj?.factors?.[theme]?.[appearance]?.general || {}
  const sTarget  = stylesObj?.factors?.[theme]?.[appearance]?.[target] || {}
  const pGeneral = props.darkFactors?.[appearance]?.general || {}
  const pTarget  = props.darkFactors?.[appearance]?.[target] || {}
  const dGeneral = DEFAULT_DARK_FACTORS[appearance]?.general || {}
  const dTarget  = DEFAULT_DARK_FACTORS[appearance]?.[target] || {}
  return { ...dGeneral, ...dTarget, ...sGeneral, ...sTarget, ...pGeneral, ...pTarget }
}

function applyFor(stylesObj, appearance, target, hex){
  if (!isDark.value) return hex
  const spec = resolveSpec(stylesObj, appearance, target)
  return applyOps(hex, spec)
}

const wrapperClass = computed(() => {
  const appearance = effectiveAppearance.value
  if (appearance === 'outline') return 'bg-transparent border'
  if (appearance === 'ghost') return 'bg-transparent border'
  const palette = appearance === 'solid' ? mapSolid : mapSoft
  const base = palette[props.variant] || palette.default
  const text = appearance === 'solid' ? 'text-white' : 'dark:text-neutral-100'
  return `${base} ${text}`
})

const wrapperStyle = computed(() => {
  const appearance = effectiveAppearance.value
  const s = styles.value
  if (!s) return { borderColor: '#d1d5db' }
  if (appearance === 'soft') {
    if (isDark.value) {
      const startHex = applyFor(s,'soft','start', s.text)
      const endHex   = applyFor(s,'soft','end', s.hover)
      const startHexDark = applyOps(startHex, { darken: 0.8 })
      const endHexDark   = applyOps(endHex, { darken: 0.2 })
      const bc = applyFor(s,'soft','border', '#262626')
      const borderColor = (!props.appearance && !props.headerAppearance && (props.variant === 'default')) ? lightenHex(bc, 0.20) : bc
      return { backgroundImage: `linear-gradient(35deg, ${hexToRgba(endHexDark, 1)} 0%, ${hexToRgba(startHexDark, 1)} 100%)`, borderColor }
    }
    const bc = darkenHex(saturateHex(s.base, 0.3), 0.06)
    const borderColor = (!props.appearance && !props.headerAppearance && (props.variant === 'default')) ? lightenHex(bc, 0.20) : bc
    return { backgroundImage: `linear-gradient(-5deg, ${lightenHex(s.base, 1)} 0%, ${lightenHex(s.base, 0.5)} 90%, ${lightenHex(s.base, 0)} 100%)`, borderColor }
  }
  if (appearance === 'solid') {
    if (isDark.value) {
      const startHex = applyFor(s,'solid','start', s.text)
      const endHex   = applyFor(s,'solid','end', s.hover)
      return { backgroundImage: `linear-gradient(-5deg, ${hexToRgba(startHex, 1)} 0%, ${hexToRgba(endHex, 1)} 100%)`, borderColor: applyFor(s,'solid','border', '#3f3f46') }
    }
    return { backgroundImage: `linear-gradient(-5deg, ${s.bright} 0%, ${s.hover} 100%)` }
  }
  if (appearance === 'outline') {
    if (isDark.value) {
      const b = applyFor(s,'outline','border', s.text)
      const bc = key.value === 'black' ? lightenHex(b, 0.20) : b
      return { borderColor: bc }
    }
    return { borderColor: lightenHex(s.text, 0.65) }
  }
  if (appearance === 'ghost') {
    if (isDark.value) {
      const b = applyFor(s,'ghost','border', s.text)
      const bc = key.value === 'black' ? lightenHex(b, 0.04) : applyOps(b, { darken: 0.60 })
      return { borderColor: bc }
    }
    return { borderColor: '#e2e8f0' }
  }
  return null
})

const headerStyle = computed(() => {
  const appearance = effectiveHeaderAppearance.value
  const s = styles.value
  if (!s) return { backgroundImage: `linear-gradient(45deg, rgba(237, 240, 244, 0.5) 0%, rgba(234, 234, 234, 0.1) 100%)`, borderColor: isDark.value ? '#3f3f46' : '#e5e7eb' }
  if (appearance === 'soft') {
    if (isDark.value) {
      const startHex = applyFor(s,'soft','start', s.text)
      const endHex   = applyFor(s,'soft','end', s.hover)
      const endHexDark = applyOps(endHex, { darken: 0.40 })
      const bc = applyFor(s,'soft','border', '#3f3f46')
      const borderColor = (!props.appearance && !props.headerAppearance && (props.variant === 'default')) ? lightenHex(bc, 0.20) : bc
      return { backgroundImage: `linear-gradient(35deg, ${endHexDark} 0%, ${startHex} 100%)`, borderColor }
    }
    const bc = '#e5e7eb'
    const borderColor = (!props.appearance && !props.headerAppearance && (props.variant === 'default')) ? lightenHex(bc, 0.20) : bc
    return { backgroundImage: `linear-gradient(140deg, ${lightenHex(s.base, 0)} 0%, ${lightenHex(s.base, 0.6)} 30%, ${lightenHex(s.base, 0.8)} 100%)`, borderColor }
  }
  if (appearance === 'solid') {
    if (isDark.value) {
      const startHex = applyFor(s,'solid','start', desaturateHex(s.hover, 0.2))
      const midHex   = applyFor(s,'solid','general', s.bright)
      const endHex   = applyFor(s,'solid','end', (s.light || s.bright))
      return { backgroundImage: `linear-gradient(45deg, ${startHex} 10%, ${midHex} 60%, ${endHex} 100%)`, borderColor: applyFor(s,'solid','border', '#3f3f46') }
    }
    return { backgroundImage: `linear-gradient(45deg, ${desaturateHex(s.hover, 0.2)} 10%, ${s.bright} 60%, ${s.light || s.bright} 100%)`, borderColor: '#e5e7eb' }
  }
  if (appearance === 'outline') {
    if (isDark.value) {
      const startHex = applyFor(s,'outline','start', s.text)
      const endHex   = applyFor(s,'outline','end', s.hover)
      const endHexDark = applyOps(endHex, { darken: 0.40 })
      const b = applyFor(s,'outline','border', s.text)
      const bc = key.value === 'black' ? lightenHex(b, 0.20) : b
      return { backgroundImage: `linear-gradient(35deg, ${endHexDark} 0%, ${startHex} 100%)`, borderColor: bc }
    }
    return { backgroundImage: `linear-gradient(35deg, ${applyFor(s,'outline','start', s.base)} 0%, ${applyFor(s,'outline','end', '#ffffff')} 100%)`, borderColor: lightenHex(s.text, 0.75) }
  }
  if (appearance === 'ghost') {
    if (isDark.value) {
      const startHex = applyFor(s,'ghost','start', s.text)
      const endHex   = applyFor(s,'ghost','end', s.hover)
      const startHexDark = applyOps(startHex, { darken: 0.60 })
      const endHexDark   = applyOps(endHex,   { darken: 0.80 })
      const b = applyFor(s,'ghost','border', s.text)
      const bc = key.value === 'black' ? lightenHex(b, 0.10) : applyOps(b, { darken: 0.60 })
      return { backgroundImage: `linear-gradient(35deg, ${endHexDark} 0%, ${startHexDark} 100%)`, borderColor: bc }
    }
    return { backgroundImage: `linear-gradient(35deg, ${applyFor(s,'ghost','start', lightenHex(saturateHex(s.base, 0.2), 0.65))} 0%, ${applyFor(s,'ghost','end', lightenHex(s.base, 0.85))} 100%)`, borderColor: '#e2e8f0' }
  }
  return { borderColor: isDark.value ? '#3f3f46' : '#d1d5db' }
})


const headerIconWrapStyle = computed(() => {
  const s = styles.value
  if (!props.headerIcon || !s) return { aspectRatio: '1 / 1' }
  if (!props.headerIconBg) return { background: 'transparent', aspectRatio: '1 / 1' }
  const appearance = effectiveHeaderAppearance.value
  let bg
  if (appearance === 'solid') {
    const startHex = applyFor(s,'solid','start', s.base)
    const alpha = isDark.value ? 0.18 : 0.10
    bg = `linear-gradient(35deg, ${hexToRgba(startHex, alpha)} 0%, rgba(255,255,255,0) 100%)`
  } else if (appearance === 'soft') {
    const startHex = applyFor(s,'soft','start', s.text)
    const alphaStart = isDark.value ? 0.22 : 0.04
    const alphaEnd = isDark.value ? 0.10 : 0.00
    bg = `linear-gradient(35deg, ${hexToRgba(startHex, alphaStart)} 0%, rgba(255,255,255,${alphaEnd}) 100%)`
  } else if (appearance === 'outline') {
    const startHex = applyFor(s,'outline','start', s.text)
    const alpha = isDark.value ? 1 : 0.06
    bg = `linear-gradient(35deg, ${hexToRgba(startHex, alpha)} 0%, rgba(255,255,255,0) 100%)`
  } else if (appearance === 'ghost') {
    const startHex = applyFor(s,'ghost','start', s.text)
    const alpha = isDark.value ? 0.12 : 0.04
    bg = `linear-gradient(35deg, ${hexToRgba(startHex, alpha)} 0%, rgba(255,255,255,0) 100%)`
  } else {
    bg = `linear-gradient(35deg, ${hexToRgba(s.base, 0.2)} 0%, rgba(255,255,255,0) 100%)`
  }
  return { backgroundImage: bg, aspectRatio: '1 / 1' }
})

const headerIconIconStyle = computed(() => {
  const s = styles.value
  if (!props.headerIcon || !s) return null
  const appearance = effectiveHeaderAppearance.value
  if (isDark.value && (appearance === 'outline' || appearance === 'soft' || appearance === 'ghost')) {
    const base = s.bright || s.text
    let c = saturateHex(base, 0.5)
    if (key.value === 'black') c = lightenHex(c, 0.25)
    return { color: c }
  }
  const color = isDark.value
    ? (appearance === 'solid' ? applyFor(s,'solid','text','#ffffff') : applyFor(s,'soft','text', s.text))
    : (appearance === 'solid' ? '#ffffff' : s.text)
  if (!isDark.value && appearance !== 'solid' && key.value === 'black') {
    return { color: '#000000' }
  }
  return { color }
})

// headerStyle includes borderColor; keep class as 'border-b'
</script>
