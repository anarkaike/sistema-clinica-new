<template>
  <aside :class="[baseClasses, desktopPos, desktopWidth, mobilePos, mobileWidth]">
    <div class="h-17.5 flex items-center gap-2 px-3 border-b border-neutral-200">
      <button class="p-2 rounded hover:bg-neutral-100" @click="toggle">
        <Icon name="ChevronLeft" :class="collapsed ? 'rotate-180' : ''" class="w-5 h-5 text-neutral-700" />
      </button>
      <div v-if="!collapsed && !animating" class="flex items-center gap-2">
        <div class="h-8 w-8 rounded bg-violet-500"></div>
        <div class="leading-tight">
          <div class="text-sm font-semibold">Demo Clinic</div>
          <div class="text-[11px] text-neutral-500">Dashboard Inteligente</div>
        </div>
      </div>
    </div>

    <nav class="p-2 space-y-1">
      <SidebarItem
        v-for="item in items"
        :key="item.key"
        :item="item"
        :collapsed="collapsed"
        :animating="animating"
      />
    </nav>
  </aside>
</template>

<script setup>
import { defineProps, defineEmits, ref, watch, computed } from 'vue'
import Icon from '../ui/Icon.vue'
import SidebarItem from './SidebarItem.vue'

const emit = defineEmits(['update:collapsed', 'animating'])
const props = defineProps({ items: { type: Array, default: () => [] }, collapsed: { type: Boolean, default: false } })

const animating = ref(false)
watch(() => props.collapsed, () => {
  animating.value = true
  emit('animating', true)
  setTimeout(() => { animating.value = false; emit('animating', false) }, 300)
})

function toggle() {
  emit('update:collapsed', !props.collapsed)
}

const baseClasses = 'bg-white border-r border-neutral-200 overflow-hidden ease-in-out transition-all duration-300 md:transition-none md:duration-0'
const desktopPos = 'md:sticky md:top-0 md:h-svh'
const desktopWidth = computed(() => (props.collapsed ? 'md:w-16' : 'md:w-64'))
const mobilePos = computed(() => (animating.value ? 'fixed inset-y-0 left-0 z-50 h-svh' : (props.collapsed ? 'relative h-svh' : 'fixed inset-y-0 left-0 z-50 h-svh')))
const mobileWidth = computed(() => (props.collapsed ? 'w-16' : 'w-64'))
</script>
