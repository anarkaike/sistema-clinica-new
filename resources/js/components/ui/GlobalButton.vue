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
        size="middle"
        @click="onClick"
        :aria-haspopup="true"
        :aria-expanded="open"
      >
        <template #icon>
          <span v-if="icon && iconPosition==='left'" class="anticon"><Icon :name="icon" class="w-4 h-4 -mt-[7.5px] -ml-[7px]" /></span>
        </template>
        <span class="-mt-[5px] mb-[5px] -mr-[7px]">{{ label }}</span>
        <Icon v-if="icon && iconPosition==='right'" :name="icon" :class="iconClass" />
        <Icon v-if="loading" name="Loader" class="w-4 h-4 animate-spin" />
        <span v-if="hasCaret" class="anticon"><Icon name="ChevronDown" class="w-4 h-4 -mt-[7.5px] -mr-[7px]" /></span>
      </a-button>
    </a-popover>
    <a-button v-else
      :disabled="disabled || loading"
      :class="['py-2 rounded-xl font-semibold inline-flex items-center gap-2', appearanceClass, disabledClass]"
      size="middle"
      @click="emit('click')"
    >
      <template #icon>
        <span v-if="icon && iconPosition==='left'" class="anticon"><Icon :name="icon" class="w-4 h-4 -mt-[7.5px] -ml-[7px]" /></span>
      </template>
      <span class="-mt-[5px] mb-[5px] -mr-[7px]">{{ label }}</span>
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
}
const appearanceClass = computed(() => colorMap[props.color]?.[props.appearance] || colorMap.neutral.soft)
const disabledClass = computed(() => (props.disabled || props.loading) ? 'opacity-60 pointer-events-none' : '')
const iconClass = computed(() => ({ sm:'w-4 h-4', md:'w-4 h-4', lg:'w-5 h-5' }[props.size]))

function broadcastOpen(){
  window.dispatchEvent(new CustomEvent('global-popover-open', { detail: uid }))
}
function handleGlobalOpen(e){ if (e.detail !== uid) closeAll() }
onMounted(() => window.addEventListener('global-popover-open', handleGlobalOpen))
onBeforeUnmount(() => window.removeEventListener('global-popover-open', handleGlobalOpen))
watch(open, (v) => { if (v) broadcastOpen() })
</script>
