<template>
  <div :class="wrapClass">
    <div v-for="(it, i) in items" :key="i" :class="pillClass">
      <span :class="dotClass(it)" :style="dotStyle(it)"></span>
      <span :style="labelStyle(it)">{{ it.label }}</span>
    </div>
  </div>
</template>

<script setup>
import { computed, ref, onMounted, onBeforeUnmount } from 'vue'
const props = defineProps({ items: { type: Array, default: () => [] }, position: { type: String, default: 'bottom' }, size: { type: String, default: 'sm' }, align: { type: String, default: 'start' } })
const wrapClass = computed(() => {
  if (props.position === 'left' || props.position === 'right') return 'flex flex-col gap-2'
  const align = props.align === 'center' ? 'justify-center' : props.align === 'end' ? 'justify-end' : 'justify-start'
  return `flex flex-wrap items-center gap-2 ${align}`
})
const pillClass = computed(() => props.size === 'sm' ? 'px-2 h-5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-xs flex items-center gap-2' : 'px-3 h-6 rounded-full bg-neutral-100 dark:bg-neutral-800 text-sm flex items-center gap-2')
const dotClass = it => (typeof it.color === 'string' && it.color.startsWith('#')) ? 'w-2.5 h-2.5 rounded-full' : `w-2.5 h-2.5 rounded-full ${it.color || 'bg-neutral-400'}`
const dotStyle = it => (typeof it.color === 'string' && it.color.startsWith('#')) ? { backgroundColor: it.color } : {}

const isDark = ref(false)
function updateDark(){
  try {
    const el = document?.documentElement
    isDark.value = !!(el && (el.classList.contains('dark') || el.getAttribute('data-theme') === 'dark'))
  } catch {}
}
onMounted(() => {
  updateDark()
  try {
    const el = document?.documentElement
    const obs = new MutationObserver(updateDark)
    obs.observe(el, { attributes: true, attributeFilter: ['class','data-theme'] })
    cleanup = () => obs.disconnect()
  } catch {}
})
let cleanup = () => {}
onBeforeUnmount(() => cleanup())

function toHex(c){
  if (!c) return c
  if (c.startsWith('#')) return c
  const key = c.replace(/^bg-/, '').replace(/^text-/, '')
  const map = {
    'green-500': '#22c55e',
    'amber-500': '#f59e0b',
    'violet-500': '#7c3aed',
    'sky-500': '#0ea5e9',
    'rose-500': '#e11d48',
    'blue-500': '#3b82f6',
    'gray-500': '#6b7280',
    'slate-500': '#64748b',
    'neutral-500': '#737373',
    'gray-400': '#9ca3af',
    'slate-400': '#94a3b8',
    'neutral-400': '#a3a3a3'
  }
  return map[key] || c
}
const labelStyle = it => (isDark.value ? { color: toHex(it.color) } : {})
</script>
