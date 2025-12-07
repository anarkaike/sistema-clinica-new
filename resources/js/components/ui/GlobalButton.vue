<template>
  <div class="inline-block" @keydown.esc="closeAll">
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
        :disabled="disabled || loading"
        :class="['py-2 rounded-xl font-semibold inline-flex items-center gap-2', appearanceClass, disabledClass]"
        :style="computedButtonStyle"
        size="middle"
        @click="onClick"
        @mouseenter="onMouse(true)"
        @mouseleave="onMouse(false)"
        :aria-haspopup="true"
        :aria-expanded="open"
      >
        <template #icon>
          <span v-if="icon && iconPosition==='left'" class="anticon"><Icon :name="icon" class="w-4 h-4 -mt-[7.5px] -ml-[7px]" /></span>
        </template>
        <span class="-mt-[5px] mb-[5px] -mr-[7px] font-semibold">{{ label }}</span>
        <Icon v-if="icon && iconPosition==='right'" :name="icon" :class="iconClass" />
        <Icon v-if="loading" name="Loader" class="w-4 h-4 animate-spin" />
        <span v-if="hasCaret" class="anticon"><Icon name="ChevronDown" :class="caretClass" /></span>
      </a-button>
    </a-popover>
    <a-button v-else
      :disabled="disabled || loading"
      :class="['py-2 rounded-xl font-semibold inline-flex items-center gap-2', appearanceClass, disabledClass]"
      :style="computedButtonStyle"
      size="middle"
      @click="emit('click')"
      @mouseenter="onMouse(true)"
      @mouseleave="onMouse(false)"
    >
      <template #icon>
        <span v-if="icon && iconPosition==='left'" class="anticon"><Icon :name="icon" class="w-4 h-4 -mt-[7.5px] -ml-[7px]" /></span>
      </template>
      <span class="-mt-[5px] mb-[5px] -mr-[7px] font-semibold">{{ label }}</span>
      <Icon v-if="icon && iconPosition==='right'" :name="icon" :class="iconClass" />
      <Icon v-if="loading" name="Loader" class="w-4 h-4 animate-spin" />
    </a-button>
  </div>
</template>

<script setup>
import Icon from './Icon.vue'
import { computed, ref, onMounted, onBeforeUnmount, watch } from 'vue'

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
  neutral: { solid: 'bg-neutral-100 text-neutral-900', outline: 'border border-neutral-300 text-neutral-700', soft: 'bg-neutral-100 text-neutral-700', ghost: 'text-neutral-700' },
  green: { solid: 'bg-green-600 text-white', outline: 'border border-green-600 text-green-700', soft: 'bg-green-50 text-green-700', ghost: 'text-green-700' },
  blue:  { solid: 'bg-blue-600 text-white', outline: 'border border-blue-600 text-blue-700', soft: 'bg-blue-50 text-blue-700', ghost: 'text-blue-700' },
  red:   { solid: 'bg-red-600 text-white', outline: 'border border-red-600 text-red-700', soft: 'bg-red-50 text-red-700', ghost: 'text-red-700' },
  violet:{ solid: 'bg-violet-600 text-white', outline: 'border border-violet-600 text-violet-700', soft: 'bg-violet-50 text-violet-700', ghost: 'text-violet-700' },
  purple:{ solid: 'bg-violet-600 text-white', outline: 'border border-violet-600 text-violet-700', soft: 'bg-violet-50 text-violet-700', ghost: 'text-violet-700' },
  amber: { solid: 'bg-amber-500 text-white', outline: 'border border-amber-500 text-amber-600', soft: 'bg-amber-50 text-amber-600', ghost: 'text-amber-600' },
  orange:{ solid: 'bg-orange-600 text-white', outline: 'border border-orange-600 text-orange-700', soft: 'bg-orange-50 text-orange-700', ghost: 'text-orange-700' },
  black: { solid: 'bg-black text-white', outline: 'border border-black text-black', soft: 'bg-neutral-900 text-white', ghost: 'text-black' },
  gray:  { solid: 'bg-gray-600 text-white', outline: 'border border-gray-600 text-gray-700', soft: 'bg-gray-100 text-gray-700', ghost: 'text-gray-700' },
  pink:  { solid: 'bg-pink-600 text-white', outline: 'border border-pink-600 text-pink-700', soft: 'bg-pink-50 text-pink-700', ghost: 'text-pink-700' },
  yellow:{ solid: 'bg-yellow-500 text-white', outline: 'border border-yellow-500 text-yellow-600', soft: 'bg-yellow-50 text-yellow-600', ghost: 'text-yellow-600' },
  lime:  { solid: 'bg-lime-600 text-white', outline: 'border border-lime-600 text-lime-700', soft: 'bg-lime-50 text-lime-700', ghost: 'text-lime-700' },
  emerald:{ solid: 'bg-emerald-600 text-white', outline: 'border border-emerald-600 text-emerald-700', soft: 'bg-emerald-50 text-emerald-700', ghost: 'text-emerald-700' },
  teal:  { solid: 'bg-teal-600 text-white', outline: 'border border-teal-600 text-teal-700', soft: 'bg-teal-50 text-teal-700', ghost: 'text-teal-700' },
  cyan:  { solid: 'bg-cyan-600 text-white', outline: 'border border-cyan-600 text-cyan-700', soft: 'bg-cyan-50 text-cyan-700', ghost: 'text-cyan-700' },
  sky:   { solid: 'bg-sky-600 text-white', outline: 'border border-sky-600 text-sky-700', soft: 'bg-sky-50 text-sky-700', ghost: 'text-sky-700' },
  indigo:{ solid: 'bg-indigo-600 text-white', outline: 'border border-indigo-600 text-indigo-700', soft: 'bg-indigo-50 text-indigo-700', ghost: 'text-indigo-700' },
  fuchsia:{ solid: 'bg-fuchsia-600 text-white', outline: 'border border-fuchsia-600 text-fuchsia-700', soft: 'bg-fuchsia-50 text-fuchsia-700', ghost: 'text-fuchsia-700' },
  rose:  { solid: 'bg-rose-600 text-white', outline: 'border border-rose-600 text-rose-700', soft: 'bg-rose-50 text-rose-700', ghost: 'text-rose-700' },
  slate: { solid: 'bg-slate-600 text-white', outline: 'border border-slate-600 text-slate-700', soft: 'bg-slate-100 text-slate-700', ghost: 'text-slate-700' },
  zinc:  { solid: 'bg-zinc-600 text-white', outline: 'border border-zinc-600 text-zinc-700', soft: 'bg-zinc-100 text-zinc-700', ghost: 'text-zinc-700' },
  stone: { solid: 'bg-stone-600 text-white', outline: 'border border-stone-600 text-stone-700', soft: 'bg-stone-100 text-stone-700', ghost: 'text-stone-700' },
}
const appearanceClass = computed(() => colorMap[props.color]?.[props.appearance] || colorMap.neutral.soft)
const disabledClass = computed(() => (props.disabled || props.loading) ? 'opacity-60 pointer-events-none' : '')
const iconClass = computed(() => ({ sm:'w-4 h-4', md:'w-4 h-4', lg:'w-5 h-5' }[props.size]))

const computedButtonStyle = computed(() => {
  if (props.buttonStyle) return props.buttonStyle
  if (props.appearance !== 'outline') return null
  const key = (props.color === 'purple') ? 'violet' : props.color
  const styles = {
    green:  { text:'#16a34a', hover:'#15803d', base:'#dcfce7', hoverEnd:'#bbf7d0' },
    blue:   { text:'#2563eb', hover:'#1d4ed8', base:'#dbeafe', hoverEnd:'#bfdbfe' },
    amber:  { text:'#f59e0b', hover:'#d97706', base:'#fef3c7', hoverEnd:'#fde68a' },
    orange: { text:'#ea580c', hover:'#c2410c', base:'#ffedd5', hoverEnd:'#fed7aa' },
    red:    { text:'#dc2626', hover:'#b91c1c', base:'#fee2e2', hoverEnd:'#fecaca' },
    black:  { text:'#111827', hover:'#0f172a', base:'#f3f4f6', hoverEnd:'#e5e7eb' },
    gray:   { text:'#4b5563', hover:'#374151', base:'#e5e7eb', hoverEnd:'#d1d5db' },
    violet: { text:'#7c3aed', hover:'#6d28d9', base:'#ede9fe', hoverEnd:'#ddd6fe' },
    pink:   { text:'#db2777', hover:'#be185d', base:'#fce7f3', hoverEnd:'#fbcfe8' },
    neutral:{ text:'#525252', hover:'#404040', base:'#f5f5f5', hoverEnd:'#e5e5e5' },
    yellow: { text:'#ca8a04', hover:'#a16207', base:'#fef9c3', hoverEnd:'#fde68a' },
    lime:   { text:'#65a30d', hover:'#4d7c0f', base:'#ecfccb', hoverEnd:'#d9f99d' },
    emerald:{ text:'#059669', hover:'#047857', base:'#d1fae5', hoverEnd:'#a7f3d0' },
    teal:   { text:'#0d9488', hover:'#0f766e', base:'#ccfbf1', hoverEnd:'#99f6e4' },
    cyan:   { text:'#0891b2', hover:'#0e7490', base:'#cffafe', hoverEnd:'#a5f3fc' },
    sky:    { text:'#0284c7', hover:'#0369a1', base:'#e0f2fe', hoverEnd:'#bae6fd' },
    indigo: { text:'#4f46e5', hover:'#4338ca', base:'#e0e7ff', hoverEnd:'#c7d2fe' },
    fuchsia:{ text:'#c026d3', hover:'#a21caf', base:'#fae8ff', hoverEnd:'#f5d0fe' },
    rose:   { text:'#e11d48', hover:'#be123c', base:'#ffe4e6', hoverEnd:'#fecdd3' },
    slate:  { text:'#475569', hover:'#334155', base:'#e2e8f0', hoverEnd:'#cbd5e1' },
    zinc:   { text:'#52525b', hover:'#3f3f46', base:'#e4e4e7', hoverEnd:'#d4d4d8' },
    stone:  { text:'#57534e', hover:'#44403c', base:'#e7e5e4', hoverEnd:'#d6d3d1' },
  }[key]
  if (!styles) return null
  const base = { color: styles.text, borderColor: styles.text, backgroundImage: `linear-gradient(135deg, #ffffff 0%, ${styles.base} 100%)` }
  if (hovering.value) return { color: styles.hover, borderColor: styles.hover, backgroundImage: `linear-gradient(135deg, ${styles.base} 0%, ${styles.hoverEnd} 100%)` }
  return base
})

const hovering = ref(false)
function onMouse(v){ hovering.value = v }

function broadcastOpen(){
  window.dispatchEvent(new CustomEvent('global-popover-open', { detail: uid }))
}
function handleGlobalOpen(e){ if (e.detail !== uid) closeAll() }
onMounted(() => window.addEventListener('global-popover-open', handleGlobalOpen))
onBeforeUnmount(() => window.removeEventListener('global-popover-open', handleGlobalOpen))
watch(open, (v) => { if (v) broadcastOpen() })
const caretClass = computed(() => ['w-[15px] h-[15px] ml-2 -mt-[7px] translate-y-[1px] transition-transform duration-200 ease-out', open.value ? 'rotate-180' : 'rotate-0'].join(' '))
</script>
