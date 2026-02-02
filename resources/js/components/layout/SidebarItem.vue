<template>
  <div>
    <a-tooltip v-if="!item.children && collapsed" :title="item.label" placement="right">
      <Link
        :href="item.href"
        :class="[
          'flex items-center gap-2 px-3 py-2 rounded',
          isActive(item?.href)
            ? activeClasses
            : 'hover:bg-slate-100 text-slate-700 dark:hover:bg-blue-900 dark:text-neutral-200'
        ]"
        :style="isActive(item?.href) ? activeStyle : {}"
        :aria-label="item.label"
        role="menuitem"
        tabindex="0"
      >
        <Icon v-if="item.icon" :name="item.icon" class="w-5 h-5 shrink-0" />
        <span v-if="!collapsed && !animating" class="text-sm">{{ item.label }}</span>
        <span v-if="isActive(item?.href)" aria-hidden :class="indicatorClass" :style="indicatorStyle"></span>
      </Link>
    </a-tooltip>
    <Link
      v-else-if="!item.children"
      :href="item.href"
        :class="[
        'flex items-center gap-2 px-3 py-2 rounded',
        isActive(item?.href)
          ? activeClasses
          : 'hover:bg-slate-100 text-slate-700 dark:hover:bg-blue-900 dark:text-neutral-200'
      ]"
      :style="isActive(item?.href) ? activeStyle : {}"
      :aria-label="item.label"
      role="menuitem"
      tabindex="0"
    >
      <Icon v-if="item.icon" :name="item.icon" class="w-5 h-5 shrink-0" />
      <span v-if="!collapsed && !animating" class="text-sm">{{ item.label }}</span>
      <span v-if="isActive(item?.href)" aria-hidden :class="indicatorClass" :style="indicatorStyle"></span>
    </Link>
    <div 
      v-else data-group="menu-group" 
      :class="['relative rounded-lg overflow-hidden', (showGradients || showCollapsedGradients) ? 'bg-white dark:bg-gradient-to-br dark:from-sky-950 dark:to-slate-900 mb-5 mt-1' : '', showBorder ? 'border-l-2 border-slate-200 dark:border-slate-800' : '']" 
      role="menu" aria-label="Submenu"
    >
      <span v-if="showGradients" aria-hidden class="absolute -top-1 -left-1 w-[100%] h-[100%] bg-gradient-to-br from-slate-400/35 via-slate-200/8 to-transparent pointer-events-none rounded-[20px] dark:hidden"></span>
      <span v-if="showCollapsedGradients" aria-hidden class="absolute -top-1 -left-1 w-[100%] h-[100%] bg-gradient-to-br from-slate-400/30 via-slate-200/6 to-transparent pointer-events-none rounded-[20px] dark:hidden"></span>
      <a-tooltip v-if="item.children && collapsed" :title="item.label" placement="right">
        <button
          @click="toggle"
          @keydown.enter.prevent="toggle"
          @keydown.space.prevent="toggle"
          :class="[
            'w-full flex items-center gap-2 px-3 py-2 rounded',
            hasActiveChild ? 'bg-slate-50 text-slate-800 dark:bg-neutral-800 dark:text-neutral-200' : 'hover:bg-slate-100 text-slate-700 dark:hover:bg-blue-900 dark:text-neutral-200'
          ]"
          :disabled="hasActiveChild"
          :aria-label="item.label"
          :aria-expanded="open"
        >
          <Icon v-if="item.icon" :name="item.icon" class="w-5 h-5 shrink-0" />
          <span v-if="!collapsed && !animating" class="flex-1 text-left text-sm">{{ item.label }}</span>
          <Icon v-if="!collapsed && !animating && !hasActiveChild" name="ChevronDown" class="w-4 h-4 ml-auto" :class="open ? 'rotate-180' : ''" />
        </button>
      </a-tooltip>
      <button
        v-else
        @click="toggle"
        @keydown.enter.prevent="toggle"
        @keydown.space.prevent="toggle"
        :class="[
          'w-full flex items-center gap-2 px-3 py-2 rounded',
            hasActiveChild ? 'bg-slate-50 text-slate-800 dark:bg-neutral-800 dark:text-neutral-200' : 'hover:bg-slate-100 text-slate-700 dark:hover:bg-blue-900 dark:text-neutral-200'
        ]"
        :disabled="hasActiveChild"
        :aria-label="item.label"
        :aria-expanded="open"
      >
        <Icon v-if="item.icon" :name="item.icon" class="w-5 h-5 shrink-0" />
        <span v-if="!collapsed && !animating" class="flex-1 text-left text-sm">{{ item.label }}</span>
        <Icon v-if="!collapsed && !animating && !hasActiveChild" name="ChevronDown" class="w-4 h-4 ml-auto" :class="open ? 'rotate-180' : ''" />
      </button>
      <div
        v-show="open && !collapsed && !animating"
        class="ml-2 mt-1 space-y-1 !mb-2"
        role="menu"
      >
        <Link
          v-for="child in item.children"
          :key="child.key"
          :href="child.href"
          :class="[
            'block text-sm px-2 py-1.5 rounded',
            isActive(child?.href)
              ? activeClasses
              : 'hover:bg-slate-100 text-slate-700 dark:hover:bg-blue-900 dark:text-neutral-200'
          ]"
          :style="isActive(child?.href) ? activeStyle : {}"
          role="menuitem"
          tabindex="0"
        >
          <span class="flex items-center gap-2">
            <Icon v-if="child.icon" :name="child.icon" class="w-4 h-4 shrink-0" />
            <span>{{ child.label }}</span>
          </span>
          <span v-if="isActive(child?.href)" aria-hidden :class="indicatorClass" :style="indicatorStyle"></span>
        </Link>
      </div>

      <div
        v-show="open && (collapsed || isExpanding)"
        class="mt-1 flex flex-col items-start gap-1 pl-2 !mb-2"
      >
        <template v-if="collapsed">
          <a-tooltip v-for="child in item.children" :key="child.key" :title="child.label" placement="right">
            <Link
              :href="child.href"
              :title="child.label"
              :class="[
                'inline-flex items-center justify-center w-8 h-8 rounded-md',
                isActive(child?.href) ? activeClasses : 'hover:bg-slate-100 text-slate-500 dark:hover:bg-blue-900 dark:text-neutral-300'
              ]"
              :style="isActive(child?.href) ? activeStyle : {}"
              :aria-label="child.label"
              role="menuitem"
              tabindex="0"
            >
              <Icon v-if="child.icon" :name="child.icon" class="w-4 h-4" />
              <Icon v-else name="Circle" class="w-4 h-4" />
            </Link>
          </a-tooltip>
        </template>
        <template v-else>
          <Link
            v-for="child in item.children"
            :key="child.key"
            :href="child.href"
            :title="child.label"
            :class="[
              'inline-flex items-center justify-center w-8 h-8 rounded-md',
              isActive(child?.href) ? activeClasses : 'hover:bg-slate-100 text-slate-500 dark:hover:bg-blue-900 dark:text-neutral-300'
            ]"
            :style="isActive(child?.href) ? activeStyle : {}"
            :aria-label="child.label"
            role="menuitem"
            tabindex="0"
          >
            <Icon v-if="child.icon" :name="child.icon" class="w-4 h-4" />
            <Icon v-else name="Circle" class="w-4 h-4" />
          </Link>
        </template>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { Link, usePage } from '@inertiajs/vue3'
import Icon from '../ui/Icon.vue'
import { getContrastColor, isValidHex } from '@utils/colors'

const props = defineProps({ item: Object, collapsed: Boolean, animating: Boolean })
const STORE_KEY = `ui:submenu:${props.item?.key}`
const open = ref(false)
try {
  const raw = localStorage.getItem(STORE_KEY)
  if (raw) open.value = JSON.parse(raw)
} catch {}

function persist() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(open.value)) } catch {}
}

function toggle() {
  if (hasActiveChild.value && open.value) return
  open.value = !open.value
  persist()
}

function normalizePath(path) {
  try {
    const u = new URL(path, window.location.origin)
    let p = u.pathname
    if (p.length > 1 && p.endsWith('/')) p = p.slice(0, -1)
    return p
  } catch {
    return path || ''
  }
}

function isActive(href) {
  if (!href) return false
  const current = normalizePath(window.location.pathname)
  const target = normalizePath(href)
  
  if (props.item?.activeMatches && Array.isArray(props.item.activeMatches)) {
    // Check if any pattern matches the current path
    // Patterns can be strings (exact or prefix if simplified) or regex strings
    const match = props.item.activeMatches.some(pattern => {
      // Treat as simple prefix if it doesn't look like regex? 
      // Or just use includes/startsWith?
      // Let's assume patterns are regex strings or exact paths.
      // If starts with /, treat as path prefix match?
      if (pattern.startsWith('/')) {
        return current === pattern || current.startsWith(pattern)
      }
      try {
        return new RegExp(pattern).test(current)
      } catch {
        return false
      }
    })
    if (match) return true
  }
  
  return current === target
}

const hasActiveChild = computed(() => Array.isArray(props.item?.children) && props.item.children.some(c => isActive(c?.href)))
watch(hasActiveChild, v => { if (v) { open.value = true; persist() } }, { immediate: true })

const showGradients = computed(() => (open.value || hasActiveChild.value) && !props.collapsed)
const showCollapsedGradients = computed(() => (open.value || hasActiveChild.value) && props.collapsed)
const showBorder = computed(() => open.value)

const page = usePage()
const brandColor = computed(() => {
    const color = page.props.branding?.colors?.brand
    return (color && isValidHex(color)) ? color : null
})

const activeStyle = computed(() => {
    if (brandColor.value) {
        return {
            backgroundColor: brandColor.value,
            color: getContrastColor(brandColor.value) === 'white' ? 'white' : 'black'
        }
    }
    return {}
})

const activeClasses = computed(() => {
    if (brandColor.value) {
        return 'relative dark:text-white' // Base class, color applied via style
    }
    return 'bg-gradient-to-r from-blue-600 to-blue-500 text-white relative dark:text-white'
})

const indicatorStyle = computed(() => {
    if (brandColor.value) {
        return {
            background: `linear-gradient(to bottom, ${brandColor.value}66, ${brandColor.value}1A, transparent)`
        }
    }
    return {}
})

const indicatorClass = computed(() => {
    if (brandColor.value) return 'absolute right-0 top-0 h-full w-1 pointer-events-none rounded-[20px]'
    return 'absolute right-0 top-0 h-full w-1 bg-gradient-to-b from-blue-500/40 via-blue-500/10 to-transparent pointer-events-none rounded-[20px]'
})

const isCollapsing = computed(() => props.animating && props.collapsed)
const isExpanding = computed(() => props.animating && !props.collapsed)


</script>
