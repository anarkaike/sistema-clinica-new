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
    </a-popover>
    <a-button v-else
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
  label: { type: String, required: true },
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
})
const emit = defineEmits(['click','confirm'])

const open = ref(false)
const uid = Math.random().toString(36).slice(2) + Date.now()
const hasPopover = computed(() => props.popover)
function onClick(){
  if (props.confirm || hasPopover.value) { open.value = !open.value; if (open.value) broadcastOpen(); return }
  emit('click')
}
function closeAll(){ open.value = false }
function confirmAction(){ emit('confirm'); closeAll() }

const hasCaret = computed(() => (props.caret ?? true) && (props.popover || props.confirm))

const sizeClass = computed(() => ({ sm: 'h-8 px-3 text-sm', md: 'h-9 px-3 text-sm', lg: 'h-10 px-4 text-base' }[props.size]))

const colorMap = {
  neutral: { solid: 'bg-neutral-600 text-white', outline: 'bg-transparent border border-neutral-300 text-neutral-700', soft: 'bg-neutral-100 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-neutral-700 !border-0' },
  green: { solid: 'bg-green-600 text-white', outline: 'bg-transparent border border-green-600 text-green-700', soft: 'bg-green-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-green-700 !border-0' },
  blue:  { solid: 'bg-blue-600 text-white', outline: 'bg-transparent border border-blue-600 text-blue-700', soft: 'bg-blue-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-blue-700 !border-0' },
  red:   { solid: 'bg-red-600 text-white', outline: 'bg-transparent border border-red-600 text-red-700', soft: 'bg-red-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-red-700 !border-0' },
  violet:{ solid: 'bg-violet-600 text-white', outline: 'bg-transparent border border-violet-600 text-violet-700', soft: 'bg-violet-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-violet-700 !border-0' },
  purple:{ solid: 'bg-violet-600 text-white', outline: 'bg-transparent border border-violet-600 text-violet-700', soft: 'bg-violet-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-violet-700 !border-0' },
  amber: { solid: 'bg-amber-500 text-white', outline: 'bg-transparent border border-amber-500 text-amber-600', soft: 'bg-amber-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-amber-600 !border-0' },
  orange:{ solid: 'bg-orange-600 text-white', outline: 'bg-transparent border border-orange-600 text-orange-700', soft: 'bg-orange-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-orange-700 !border-0' },
  black: { solid: 'bg-black text-white', outline: 'bg-transparent border border-black text-black', soft: 'bg-neutral-900 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-black !border-0' },
  gray:  { solid: 'bg-gray-600 text-white', outline: 'bg-transparent border border-gray-600 text-gray-700', soft: 'bg-gray-100 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-gray-700 !border-0' },
  pink:  { solid: 'bg-pink-600 text-white', outline: 'bg-transparent border border-pink-600 text-pink-700', soft: 'bg-pink-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-pink-700 !border-0' },
  yellow:{ solid: 'bg-yellow-500 text-white', outline: 'bg-transparent border border-yellow-500 text-yellow-600', soft: 'bg-yellow-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-yellow-600 !border-0' },
  lime:  { solid: 'bg-lime-600 text-white', outline: 'bg-transparent border border-lime-600 text-lime-700', soft: 'bg-lime-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-lime-700 !border-0' },
  emerald:{ solid: 'bg-emerald-600 text-white', outline: 'bg-transparent border border-emerald-600 text-emerald-700', soft: 'bg-emerald-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-emerald-700 !border-0' },
  teal:  { solid: 'bg-teal-600 text-white', outline: 'bg-transparent border border-teal-600 text-teal-700', soft: 'bg-teal-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-teal-700 !border-0' },
  cyan:  { solid: 'bg-cyan-600 text-white', outline: 'bg-transparent border border-cyan-600 text-cyan-700', soft: 'bg-cyan-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-cyan-700 !border-0' },
  sky:   { solid: 'bg-sky-600 text-white', outline: 'bg-transparent border border-sky-600 text-sky-700', soft: 'bg-sky-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-sky-700 !border-0' },
  indigo:{ solid: 'bg-indigo-600 text-white', outline: 'bg-transparent border border-indigo-600 text-indigo-700', soft: 'bg-indigo-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-indigo-700 !border-0' },
  fuchsia:{ solid: 'bg-fuchsia-600 text-white', outline: 'bg-transparent border border-fuchsia-600 text-fuchsia-700', soft: 'bg-fuchsia-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-fuchsia-700 !border-0' },
  rose:  { solid: 'bg-rose-600 text-white', outline: 'bg-transparent border border-rose-600 text-rose-700', soft: 'bg-rose-50 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-rose-700 !border-0' },
  slate: { solid: 'bg-slate-600 text-white', outline: 'bg-transparent border border-slate-600 text-slate-700', soft: 'bg-slate-100 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-slate-700 !border-0' },
  zinc:  { solid: 'bg-zinc-600 text-white', outline: 'bg-transparent border border-zinc-600 text-zinc-700', soft: 'bg-zinc-100 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-zinc-700 !border-0' },
  stone: { solid: 'bg-stone-600 text-white', outline: 'bg-transparent border border-stone-600 text-stone-700', soft: 'bg-stone-100 border border-neutral-500 text-neutral-700', ghost: 'bg-transparent text-stone-700 !border-0' },
}
const appearanceClass = computed(() => colorMap[props.color]?.[props.appearance] || colorMap.neutral.soft)
const disabledClass = computed(() => (props.disabled || props.loading) ? 'opacity-60 pointer-events-none' : '')
const iconClass = computed(() => {
  const base = { sm:'w-4 h-4', md:'w-4 h-4', lg:'w-5 h-5' }[props.size]
  const rotate = props.rotated ? 'transition-transform duration-200 rotate-180' : 'transition-transform duration-200 rotate-0'
  return [base, rotate].join(' ')
})

const computedButtonStyle = computed(() => {
  if (props.buttonStyle) return props.buttonStyle
  const key = (props.color === 'purple') ? 'violet' : props.color
  const styles = {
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
  }[key]
  if (!styles) return null
  if (props.appearance === 'soft'){
    const base = { color: '#4b5563', borderColor: '#d5dce5', backgroundImage: `linear-gradient(135deg, #ffffff 0%, ${styles.base} 100%)` }
    if (hovering.value) return { color: '#000000', borderColor: '#a5acb7', backgroundImage: `linear-gradient(135deg, ${styles.base} 0%, ${styles.hoverEnd} 100%)` }
    return base
  }
  if (props.appearance === 'outline'){
    const base = { color: styles.text, borderColor: styles.text }
    if (hovering.value) return { color: styles.hover, borderColor: styles.hover, backgroundImage: `linear-gradient(135deg, #ffffff 0%, ${styles.base} 100%)` }
    return base
  }
  if (props.appearance === 'ghost'){
    const base = { color: styles.text }
    if (hovering.value) return { color: styles.hover, backgroundImage: `linear-gradient(135deg, #ffffff 0%, ${styles.base} 100%)` }
    return base
  }
  if (props.appearance === 'solid'){
    const neutralTones = ['neutral','gray','slate','zinc','stone','black']
    const filterHover = key === 'black' ? 'brightness(1.15) contrast(1.2)' : (neutralTones.includes(key) ? 'brightness(1.08) contrast(1.08)' : 'saturate(1.25) brightness(1.06)')
    if (hovering.value) {
      const highlightKeys = ['black','pink','violet','indigo']
      const bg = highlightKeys.includes(key)
        ? `linear-gradient(135deg, ${styles.light || styles.bright} 0%, ${styles.bright} 40%, ${styles.hover} 100%)`
        : `linear-gradient(135deg, ${styles.bright} 0%, ${styles.hover} 100%)`
      return { color: '#ffffff', backgroundImage: bg, filter: filterHover }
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
