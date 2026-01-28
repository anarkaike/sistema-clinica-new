<template>
  <GlobalButton v-bind="$attrs" :label="resolvedLabel" icon="Filter" color="neutral" appearance="soft" popover caret :loading="loading" :badge="activeCount > 0 ? activeCount : null" @badge-click="onClear">
    <template #popover>
      <FiltersPanel :categories="enrichedCategories" :modelValue="modelValue" :searchInput="searchInput" :searchPlaceholder="searchPlaceholder" :counts="counts" @update:modelValue="onUpdate" @clear="onClear" @update:searchInput="onUpdateSearch" />
    </template>
  </GlobalButton>
</template>

<script setup>
import GlobalButton from '../GlobalButton.vue'
import FiltersPanel from './FiltersPanel.vue'
import { onMounted, watch, computed, unref } from 'vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()
const props = defineProps({
  label: { type: String, default: '' },
  categories: { type: [Array, Object], default: () => [] },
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
function onClear(){
  emit('update:searchInput', '')
  const next = {}
  const cats = unref(props.categories)
  const arr = Array.isArray(cats) ? cats : []
  arr.forEach(c => {
    if (!c || c.key === 'resumo') return
    if (c.type === 'options') next[c.key] = (c.selection === 'multiple') ? [] : ''
    else if (c.type === 'date') next[c.key] = ''
    else if (c.type === 'time') next[c.key] = ''
    else if (c.type === 'period') next[c.key] = []
    else if (c.type === 'time_range') next[c.key] = { start:'', end:'' }
    else if (c.type === 'hours') next[c.key] = []
    else next[c.key] = ''
  })
  emit('update:modelValue', next)
  emit('clear')
}
function onUpdateSearch(v){ emit('update:searchInput', v) }

const resolvedLabel = computed(() => props.label || t('filters.title'))

const activeCount = computed(() => {
  const v = props.modelValue || {}
  let count = 0
  Object.values(v).forEach(val => {
    if (val === undefined || val === null || val === '') return
    if (Array.isArray(val)) {
      if (val.length > 0) count++
    } else if (typeof val === 'object') {
       if (val.start || val.end) count++
    } else {
       count++
    }
  })
  if (props.searchInput && typeof props.searchInput === 'string' && props.searchInput.trim().length > 0) {
    count++
  }
  return count
})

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
  const raw = unref(props.categories)
  const c = Array.isArray(raw) ? raw : []
  const counts = props.counts || {}
  return c.map(cat => {
    if (!cat) return null
    if (cat.type !== 'options') return cat
    const opts = Array.isArray(cat.options) ? cat.options.map(o => ({ ...o, count: counts?.[cat.key]?.[o.value] ?? o.count })) : []
    return { ...cat, options: opts }
  }).filter(Boolean)
})
</script>
