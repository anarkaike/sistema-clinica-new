<template>
  <aside :class="['h-svh bg-white border-r border-neutral-200 sticky top-0 overflow-hidden transition-all duration-300 ease-in-out', collapsed ? 'w-16' : 'w-64']">
    <div class="h-14 flex items-center gap-2 px-3 border-b border-neutral-100">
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
import { defineProps, defineEmits, ref, watch } from 'vue'
import Icon from '../ui/Icon.vue'
import SidebarItem from './SidebarItem.vue'

const emit = defineEmits(['update:collapsed'])
const props = defineProps({ items: { type: Array, default: () => [] }, collapsed: { type: Boolean, default: false } })

const animating = ref(false)
watch(() => props.collapsed, () => {
  animating.value = true
  setTimeout(() => { animating.value = false }, 300)
})

function toggle() {
  emit('update:collapsed', !props.collapsed)
}
</script>
