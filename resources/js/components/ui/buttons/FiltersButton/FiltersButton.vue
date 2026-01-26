<template>
  <GlobalButton v-bind="$attrs" :label="resolvedLabel" icon="Filter" color="neutral" appearance="soft" popover caret :loading="loading" stickyPopover>
    <template #popover>
      <FiltersPanel :categories="enrichedCategories" :modelValue="modelValue" :searchInput="searchInput" :searchPlaceholder="searchPlaceholder" :counts="counts" @update:modelValue="onUpdate" @clear="onClear" @update:searchInput="onUpdateSearch" />
    </template>
  </GlobalButton>
</template>

<script setup>
import GlobalButton from '../GlobalButton.vue'
import FiltersPanel from './FiltersPanel.vue'
import { onMounted, watch, computed } from 'vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const props = defineProps({
  label: { type: String, default: '' },
  categories: { type: Array, default: () => [] },
  modelValue: { type: Object, default: () => ({}) },
  persistInUrl: { type: Boolean, default: false },
  paramPrefix: { type: String, default: 'filter' },
  counts: { type: Object, default: () => ({}) },
  loading: { type: Boolean, default: false },
  searchInput: { type: String, default: '' },
  searchPlaceholder: { type: String, default: '' },
  tooltipPlacement: { type: String, default: 'bottom' }
})
const emit = defineEmits(['update:modelValue','clear','update:searchInput'])
function onUpdate(v){ emit('update:modelValue', v) }
function onClear(){ emit('clear') }
function onUpdateSearch(v){ emit('update:searchInput', v) }

const resolvedLabel = computed(() => props.label || t('filters.title'))

function updateUrlFromFilters(v){
  try {
    const u = new URL(window.location.href)
    Object.entries(v || {}).forEach(([key, val]) => {
      const p = `${props.paramPrefix}_${key}`
      if (val === undefined || val === null || (Array.isArray(val) && val.length === 0) || (typeof val === 'object' && !Array.isArray(val) && !val.start && !val.end)) {
        u.searchParams.delete(p)
        return
      }
      let s = ''
      if (Array.isArray(val)) s = val.join(',')
      else if (typeof val === 'object') s = [val.start || '', val.end || ''].join(',')
      else s = String(val)
      u.searchParams.set(p, s)
    })
    const relative = `${u.pathname}?${u.searchParams.toString()}${u.hash}`
    window.history.replaceState(window.history.state, '', relative)
  } catch {}
}

function readFiltersFromUrl(){
  try {
    const u = new URL(window.location.href)
    const next = { ...(props.modelValue || {}) }
    ;(props.categories || []).forEach((c) => {
      const p = `${props.paramPrefix}_${c.key}`
      const raw = u.searchParams.get(p)
      if (!raw) return
      if (c.type === 'options' && c.selection === 'multiple') next[c.key] = raw.split(',').filter(Boolean)
      else if (c.type === 'period' || c.type === 'time_range') next[c.key] = raw.split(',')
      else next[c.key] = raw
    })
    emit('update:modelValue', next)
  } catch {}
}

onMounted(() => { if (props.persistInUrl) readFiltersFromUrl() })
watch(() => props.modelValue, (v) => { if (props.persistInUrl) updateUrlFromFilters(v) }, { deep: true })

const enrichedCategories = computed(() => {
  const maybe = props.categories as any
  const c = Array.isArray(maybe) ? maybe : (Array.isArray(maybe?.value) ? maybe.value : [])
  const counts = props.counts || {}
  return c.map(cat => {
    if (cat?.type !== 'options') return cat
    const opts = Array.isArray(cat.options) ? cat.options.map(o => ({ ...o, count: counts?.[cat.key]?.[o.value] ?? o.count })) : []
    return { ...cat, options: opts }
  })
})
</script>
