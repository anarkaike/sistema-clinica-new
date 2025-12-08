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
        <div class="text-sm font-bold flex items-center gap-2">
          <slot name="title">
            {{ title }}
          </slot>
        </div>
        <slot name="subtitle">
          <div v-if="subtitle" :class="[ 'text-xs', effectiveAppearance === 'solid' ? 'text-white' : 'text-neutral-500 dark:text-neutral-400' ]">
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
    <div class="px-3 py-2" v-show="!collapsed || !collapsible" data-testid="card-content"><slot /></div>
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
  headerIcon: { type: String, default: '' },
  headerIconBg: { type: Boolean, default: true },
  persistId: { type: String, default: '' },
  persistAuto: { type: Boolean, default: true }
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
  black: mapSolid.black
}

const effectiveAppearance = computed(() => (props.appearance || props.variantStyle || 'soft'))
let theme = null
const localIsDark = ref(false)
onMounted(() => { localIsDark.value = typeof document !== 'undefined' ? document.documentElement.classList.contains('dark') : false })
if (getActivePinia()) { theme = useThemeStore() }
const isDark = computed(() => theme ? theme.isDark : localIsDark.value)
const key = computed(() => (props.variant === 'purple') ? 'violet' : props.variant)
const styles = computed(() => ({
  default:{ text:'#525252', hover:'#1f2937', bright:'#9ca3af', base:'#f5f5f5', hoverEnd:'#e5e5e5' },
  green:  { text:'#16a34a', hover:'#15803d', bright:'#22c55e', base:'#dcfce7', hoverEnd:'#bbf7d0' },
  blue:   { text:'#2563eb', hover:'#1d4ed8', bright:'#0a66fc', base:'#dbeafe', hoverEnd:'#bfdbfe' },
  amber:  { text:'#f59e0b', hover:'#d97706', bright:'#f59e0b', base:'#fef3c7', hoverEnd:'#fde68a' },
  orange: { text:'#ea580c', hover:'#c2410c', bright:'#f97316', base:'#ffedd5', hoverEnd:'#fed7aa' },
  red:    { text:'#dc2626', hover:'#b91c1c', bright:'#ef4444', base:'#fee2e2', hoverEnd:'#fecaca' },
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
    if (isDark.value) return { backgroundImage: `linear-gradient(-5deg, ${hexToRgba(darkenHex('#111827',0.06), 1)} 0%, ${hexToRgba('#0b0f14', 1)} 100%)`, borderColor: '#262626' }
    return { backgroundImage: `linear-gradient(-5deg, ${lightenHex(s.base, 1)} 0%, ${lightenHex(s.base, 0.5)} 90%, ${lightenHex(s.base, 0)} 100%)`, borderColor: darkenHex(saturateHex(s.base, 0.3), 0.06) }
  }
  if (appearance === 'solid') {
    if (isDark.value) return { backgroundImage: `linear-gradient(-5deg, ${hexToRgba(s.text, 1)} 0%, ${hexToRgba(s.hover, 1)} 100%)`, borderColor: '#3f3f46' }
    return { backgroundImage: `linear-gradient(-5deg, ${s.bright} 0%, ${s.hover} 100%)` }
  }
  if (appearance === 'outline') return { borderColor: isDark.value ? '#3f3f46' : lightenHex(s.text, 0.65) }
  if (appearance === 'ghost') return { borderColor: isDark.value ? '#3f3f46' : '#e2e8f0' }
  return null
})

const headerStyle = computed(() => {
  const appearance = effectiveAppearance.value
  const s = styles.value
  if (!s) return { backgroundImage: `linear-gradient(45deg, rgba(237, 240, 244, 0.5) 0%, rgba(234, 234, 234, 0.1) 100%)`, borderColor: isDark.value ? '#3f3f46' : '#e5e7eb' }
  if (appearance === 'soft') {
    if (isDark.value) return { backgroundImage: `linear-gradient(140deg, #0f1115 0%, #13161c 50%, #171a20 100%)`, borderColor: '#3f3f46' }
    return { backgroundImage: `linear-gradient(140deg, ${lightenHex(s.base, 0)} 0%, ${lightenHex(s.base, 0.6)} 30%, ${lightenHex(s.base, 0.8)} 100%)`, borderColor: '#e5e7eb' }
  }
  if (appearance === 'solid') {
    if (isDark.value) return { backgroundImage: `linear-gradient(45deg, ${desaturateHex(s.hover, 0.2)} 10%, ${s.bright} 60%, ${s.light || s.bright} 100%)`, borderColor: '#3f3f46' }
    return { backgroundImage: `linear-gradient(45deg, ${desaturateHex(s.hover, 0.2)} 10%, ${s.bright} 60%, ${s.light || s.bright} 100%)`, borderColor: '#e5e7eb' }
  }
  if (appearance === 'outline') return { backgroundImage: `linear-gradient(45deg, ${s.base} 0%, #ffffff 100%)`, borderColor: isDark.value ? '#3f3f46' : lightenHex(s.text, 0.75) }
  if (appearance === 'ghost') return { backgroundImage: `linear-gradient(45deg, ${lightenHex(saturateHex(s.base, 0.2), 0.65)} 0%, ${lightenHex(s.base, 0.85)} 55%, #ffffff 100%)`, borderColor: isDark.value ? '#3f3f46' : '#e2e8f0' }
  return { borderColor: isDark.value ? '#3f3f46' : '#d1d5db' }
})


const headerIconWrapStyle = computed(() => {
  const s = styles.value
  if (!props.headerIcon || !s) return { aspectRatio: '1 / 1' }
  if (!props.headerIconBg) return { background: 'transparent', aspectRatio: '1 / 1' }
  const appearance = effectiveAppearance.value
  let bg
  if (appearance === 'solid') {
    bg = `linear-gradient(120deg, ${hexToRgba(s.base, 0)} 0%, ${hexToRgba(lightenHex(s.base, 0.5), 0.18)} 85%, rgba(255,255,255,0.35) 100%)`
  } else if (appearance === 'soft') {
    bg = `linear-gradient(45deg, ${hexToRgba(s.base, 0.22)} 0%, ${hexToRgba(lightenHex(s.base, 0.4), 0.32)} 55%, rgba(255,255,255,0.85) 100%)`
  } else if (appearance === 'outline') {
    bg = `linear-gradient(65deg, ${hexToRgba(s.base, 1)} 0%, ${hexToRgba(lightenHex(s.base, 0.6), 0.26)} 25%, rgba(255,255,255,0.25) 100%)`
  } else if (appearance === 'ghost') {
    bg = `linear-gradient(45deg, ${hexToRgba(s.base, 0.12)} 0%, ${hexToRgba(lightenHex(s.base, 0.3), 0.2)} 55%, rgba(255,255,255,0.65) 100%)`
  } else {
    bg = `linear-gradient(45deg, ${hexToRgba(s.base, 0.2)} 0%, ${hexToRgba(lightenHex(s.base, 0.4), 0.28)} 55%, rgba(255,255,255,0.8) 100%)`
  }
  return { backgroundImage: bg, aspectRatio: '1 / 1' }
})

const headerIconIconStyle = computed(() => {
  const s = styles.value
  if (!props.headerIcon || !s) return null
  const appearance = effectiveAppearance.value
  const color = appearance === 'solid' ? '#ffffff' : s.text
  return { color }
})

// headerStyle includes borderColor; keep class as 'border-b'
</script>
