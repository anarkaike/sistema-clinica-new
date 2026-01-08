<template>
  <aside
    data-cy="sidebar-menu"
    :class="[baseClasses, desktopPos, desktopWidth, mobilePos, mobileWidth, mobileTransform]"
    :style="mobileStyle"
    class="border-t border-slate-200 shadow-[0_0_5px_0_rgba(0,0,0,0.1)]"
  >
    <div class="h-14 flex items-center gap-2 px-3 border-b border-neutral-200 dark:border-slate-800 border-t border-slate-200 shadow-[0_0_5px_0_rgba(0,0,0,0.1)]">
      <button class="p-2 rounded hover:bg-neutral-100 dark:hover:bg-slate-800" @click="toggle">
        <Icon name="ChevronLeft" :class="collapsed ? 'rotate-180' : ''" class="w-5 h-5 text-neutral-700 dark:text-white" />
      </button>
      <div v-if="!collapsed && !animating" class="flex items-center gap-2">
        <div class="h-8 w-8 rounded bg-violet-500"></div>
        <div class="leading-tight">
          <div class="text-sm font-semibold text-slate-800 dark:text-white">{{ t('app.title') }}</div>
          <div class="text-[11px] text-neutral-600 dark:text-white">{{ t('menu.dashboard') }}</div>
        </div>
      </div>
    </div>

    <div class="flex-1 overflow-y-auto">
      <nav class="p-2 pl-0 pr-0 space-y-1">
        <SidebarItem
          v-for="item in items"
          :key="item.key"
          :item="item"
          :collapsed="collapsed"
          :animating="animating"
        />
      </nav>
    </div>

    <div class="h-12 border-t border-neutral-200 dark:border-slate-800 flex items-center justify-between px-3
    border-t border-slate-200 shadow-[0_0_5px_0_rgba(0,0,0,0.1)]">
      <div v-if="!collapsed && !animating" data-footer-label class="text-[12px] text-neutral-600 dark:text-neutral-400">© 2025 {{ t('app.title') }}</div>
      <button data-cy="sidebar-logout" class="p-2 rounded hover:bg-neutral-100 dark:hover:bg-slate-800" @click="emit('logout')" :aria-label="t('avatar.logout')">
        <Icon name="LogOut" class="w-5 h-5 text-rose-600" />
      </button>
    </div>
  </aside>
</template>

<script setup>
import { defineProps, defineEmits, ref, watch, computed } from 'vue'
import Icon from '../ui/Icon.vue'
import SidebarItem from './SidebarItem.vue'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const emit = defineEmits(['update:collapsed', 'animating', 'logout'])
const props = defineProps({ items: { type: Array, default: () => [] }, collapsed: { type: Boolean, default: false } })

const animating = ref(false)
const manualAnimating = ref(false)
watch(() => props.collapsed, () => {
  if (manualAnimating.value) return
  animating.value = true
  emit('animating', true)
  setTimeout(() => { animating.value = false; emit('animating', false) }, 300)
})

function toggle() {
  if (!props.collapsed) {
    manualAnimating.value = true
    animating.value = true
    emit('animating', true)
    slidePhase.value = 'from-collapse'
    requestAnimationFrame(() => { slidePhase.value = 'to-collapse' })
    setTimeout(() => {
      emit('update:collapsed', true)
      animating.value = false
      emit('animating', false)
      slidePhase.value = 'idle'
      manualAnimating.value = false
    }, 300)
  } else {
    emit('update:collapsed', false)
  }
}

const baseClasses = 'bg-white dark:bg-slate-900 border-r border-neutral-200 dark:border-slate-800 overflow-hidden flex flex-col ease-in-out transition-[transform,width] duration-300 md:transition-none md:duration-0'
const desktopPos = 'md:sticky md:top-0 md:h-svh'
const desktopWidth = computed(() => (props.collapsed ? 'md:w-16' : 'md:w-64'))
// Mobile:
// - colapsada: trilho de ícones visível (fixed) com w-16
// - expandida: overlay (fixed) com w-64 e backdrop
const mobilePos = computed(() => (props.collapsed ? 'fixed inset-y-0 left-0 z-40 h-svh' : 'fixed inset-y-0 left-0 z-50 h-svh'))
const mobileWidth = computed(() => {
  if (!animating.value) return props.collapsed ? 'w-16' : 'w-64'
  if (slidePhase.value === 'from-collapse') return 'w-64'
  if (slidePhase.value === 'to-collapse') return 'w-16'
  return props.collapsed ? 'w-16' : 'w-64'
})

const slidePhase = ref('idle')
watch(() => props.collapsed, (newVal, oldVal) => {
  animating.value = true
  emit('animating', true)
  if (oldVal === true && newVal === false) {
    slidePhase.value = 'from-expand'
    requestAnimationFrame(() => { slidePhase.value = 'to-expand' })
  } else if (oldVal === false && newVal === true) {
    slidePhase.value = 'from-collapse'
    requestAnimationFrame(() => { slidePhase.value = 'to-collapse' })
  }
  setTimeout(() => { animating.value = false; emit('animating', false); slidePhase.value = 'idle' }, 300)
})

const mobileTransform = computed(() => {
  if (!animating.value) {
    return props.collapsed ? '' : 'translate-x-0'
  }
  switch (slidePhase.value) {
    case 'from-expand':
      return '-translate-x-full'
    case 'to-expand':
      return 'translate-x-0'
    case 'from-collapse':
      return 'translate-x-0'
    case 'to-collapse':
      return 'translate-x-0'
    default:
      return ''
  }
})

const mobileStyle = computed(() => {
  const style = {}
  if (animating.value || !props.collapsed) {
    let tx = '0%'
    switch (slidePhase.value) {
      case 'from-expand': tx = '-100%'; break
      case 'to-expand': tx = '0%'; break
      case 'from-collapse': tx = '0%'; break
      case 'to-collapse': tx = '0%'; break
      default: tx = '0%'
    }
    // aplica transform apenas no mobile (sem prefixo md)
    style.transform = `translateX(${tx})`
    style.transition = 'transform 300ms ease-in-out, width 300ms ease-in-out'
  }
  return style
})
</script>
