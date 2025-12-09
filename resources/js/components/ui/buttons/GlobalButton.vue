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
import { resolveToken } from '../../../utils/palette'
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
const appearanceClass = computed(() => '')
const disabledClass = computed(() => (props.disabled || props.loading) ? 'opacity-60 pointer-events-none' : '')
const iconClass = computed(() => {
  const base = { sm:'w-4 h-4', md:'w-4 h-4', lg:'w-5 h-5' }[props.size]
  const rotate = props.rotated ? 'transition-transform duration-200 rotate-180' : 'transition-transform duration-200 rotate-0'
  return [base, rotate].join(' ')
})

const computedButtonStyle = computed(() => {
  if (props.buttonStyle) return props.buttonStyle
  const key = (props.color === 'purple') ? 'violet' : props.color
  const mode = (typeof document !== 'undefined') ? (document.documentElement.getAttribute('data-theme') || 'light') : 'light'
  const bg = resolveToken('btn.bg', { variant: key, appearance: props.appearance }, mode)
  const text = resolveToken('btn.text', { variant: key, appearance: props.appearance }, mode)
  const border = resolveToken('btn.border', { variant: key, appearance: props.appearance }, mode)
  const hoverBg = resolveToken('btn.hover', { variant: key, appearance: props.appearance }, mode)
  const base = { color: text, borderColor: border, backgroundColor: bg }
  if (hovering.value) return { ...base, backgroundColor: hoverBg }
  return base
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
