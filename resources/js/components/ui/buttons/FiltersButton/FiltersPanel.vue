<template>
  <div class="w-[80vw] mx-auto md:w-full md:mx-0 md:min-w-[600px] md:max-w-[1000px]" data-cy="filters-panel">
    <div class="flex items-center justify-between px-1 py-1 border-b border-neutral-200 gap-2 md:gap-5">
      <div class="text-sm font-semibold whitespace-nowrap hidden md:block">
        {{ currentCategory?.title || currentCategory?.label || t('filters.title') }}
      </div>
      <div class="flex gap-2 md:gap-4 items-center flex-1 md:flex-none">
        <FieldInput
          :value="searchInput"
            @update:value="updateSearch"
          iconLeft="Search"
          :placeholder="(searchPlaceholder && searchPlaceholder.length) ? searchPlaceholder : t('common.searchPlaceholder')"
          class="flex-1 -mt-1 mb-1 min-w-0"
        />
        <SecondaryButton
          v-if="activeSummaryGroups.length > 0"
          :label="t('filters.clearAll')"
          icon="X"
          appearance="ghost"
          @click="clearAll"
          class="-mt-1 mb-1 -mr-1 whitespace-nowrap"
        />
      </div>
    </div>
    <div class="flex flex-col md:grid md:grid-cols-[160px_1px_1fr] h-[500px] max-h-[70vh] md:max-h-none md:h-[360px]">
      <div class="p-2 md:p-0 md:pt-2 md:pr-2 border-b md:border-b-0 border-neutral-100 shrink-0">
        <div class="flex md:block gap-2 md:space-y-1 overflow-x-auto pb-1 md:pb-0">
          <button
            v-for="cat in computedCategories" :key="cat.key" @click="active=cat.key"
            :class="['flex-shrink-0 md:w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors', active===cat.key ? 'bg-blue-600 !text-white' : 'bg-neutral-50 md:bg-transparent hover:bg-neutral-100 text-neutral-600']"
          >
            <div class="flex items-center gap-2">
              <Icon :name="cat.icon || 'Filter'" class="w-4 h-4" />
              <span>{{ cat.label }}</span>
            </div>
            
            <!-- Badge para outras categorias -->
            <span v-if="cat.key !== 'resumo' && categoryActiveCount(cat)>0" class="min-w-[22px] h-6 px-2 rounded-full text-xs font-semibold flex items-center justify-center mr-2"
                  :class="active===cat.key ? 'bg-white text-blue-700' : 'bg-neutral-200 text-neutral-700'">{{ categoryActiveCount(cat) }}</span>
            
            <!-- Badge para Resumo (Total) -->
            <span v-if="cat.key === 'resumo' && totalActiveCount > 0" class="min-w-[22px] h-6 px-2 rounded-full text-xs font-semibold flex items-center justify-center mr-2"
                  :class="active===cat.key ? 'bg-white text-blue-700' : 'bg-neutral-200 text-neutral-700'">{{ totalActiveCount }}</span>
          </button>
        </div>
      </div>
      <div class="hidden md:block bg-neutral-100/60"></div>
      <div class="p-3 overflow-y-auto flex-1">
        <div v-if="active==='resumo'" class="space-y-2">
          <div v-if="activeSummaryGroups.length===0" class="h-full flex items-center justify-center text-center text-sm text-neutral-500">
            <div>
              <Icon name="Filter" class="w-8 h-8 mx-auto text-neutral-300" />
              <div class="mt-2 font-medium">{{ t('filters.noneActive') }}</div>
              <div class="text-xs">{{ t('filters.selectCategoryHint') }}</div>
            </div>
          </div>
          <div v-else class="space-y-3">
            <div v-for="group in activeSummaryGroups" :key="group.key" class="border border-neutral-200 rounded-lg p-3 bg-white">
              <div class="flex items-center justify-between mb-2">
                <div class="flex items-center gap-2 text-sm font-semibold text-neutral-700">
                  <Icon :name="group.icon || 'Filter'" class="w-4 h-4 text-neutral-500" />
                  <span>{{ group.label }}</span>
                </div>
                <button @click="removeCategory(group.key)" class="text-neutral-400 hover:text-red-500 transition-colors" :title="t('filters.clearCategory')">
                  <Icon name="X" class="w-4 h-4" />
                </button>
              </div>
              <div class="flex flex-wrap gap-2">
                <button v-for="item in group.items" :key="item.id"
                        class="h-7 px-2 rounded-lg bg-neutral-100 border border-neutral-200 text-sm flex items-center gap-2 hover:bg-red-50 hover:border-red-200 hover:text-red-600 transition-colors group/item"
                        @click="removeItem(group.key, item)">
                  <span>{{ item.label }}</span>
                  <Icon name="X" class="w-3.5 h-3.5 text-neutral-400 group-hover/item:text-red-500" />
                </button>
              </div>
            </div>
          </div>
        </div>
        <div v-else>
          <div class="flex items-center justify-between">
            <div class="text-sm font-semibold">{{ currentCategory?.title || currentCategory?.label }}</div>
            <button v-if="hasActiveCurrent" class="text-xs text-blue-600 hover:text-blue-700" @click="clearCurrent">{{ t('filters.clear') }}</button>
          </div>
          <div v-if="currentCategory?.searchable" class="mt-3">
            <div class="relative">
              <Icon name="Search" class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input type="text" v-model="q" :placeholder="currentCategory.searchPlaceholder || t('filters.searchPlaceholder')" class="w-full h-9 rounded-lg bg-neutral-100 pl-9 pr-3 text-sm outline-none" />
            </div>
          </div>
          <div class="mt-3">
            <template v-if="currentCategory?.type==='options'">
              <div class="space-y-1">
                <button v-for="opt in filteredOptions" :key="opt.value" @click="toggleOption(opt)"
                        class="w-full flex items-center justify-between px-2 py-2 rounded-lg hover:bg-neutral-100">
                  <div class="flex items-center gap-2">
                    <span v-if="isMultiple" class="inline-flex items-center justify-center w-4 h-4 rounded border border-blue-500">
                      <span v-if="isActive(opt)" class="w-3 h-3 bg-blue-500"></span>
                    </span>
                    <span v-else class="inline-flex items-center justify-center w-4 h-4 rounded-full border border-blue-500">
                      <span v-if="isActive(opt)" class="w-2 h-2 rounded-full bg-blue-500"></span>
                    </span>
                    <Icon v-if="opt.icon" :name="opt.icon" class="w-4 h-4" />
                    <span class="text-sm">{{ opt.label }}</span>
                  </div>
                  <span v-if="opt.count!==undefined" class="min-w-[28px] h-6 px-2 rounded-full bg-green-500 text-white text-xs font-semibold flex items-center justify-center">{{ opt.count }}</span>
                </button>
              </div>
            </template>
            <template v-else-if="currentCategory?.type==='date'">
              <div class="space-y-3">
                <a-date-picker class="w-full" v-model:value="dateValue" format="DD/MM/YYYY" valueFormat="YYYY-MM-DD" :allowClear="false" @change="onDateChange" />
                <div class="flex justify-end">
                  <a-button size="middle" class="py-2 rounded-xl" @click="clearDate">{{ t('common.clear') }}</a-button>
                </div>
              </div>
            </template>
            <template v-else-if="currentCategory?.type==='time'">
              <div class="space-y-3">
                <a-time-picker class="w-full" :value="timeDayjs" format="HH:mm" :allowClear="false" @change="onTimeChange" />
                <div class="flex justify-end">
                  <a-button size="middle" class="py-2 rounded-xl" @click="clearTime">{{ t('common.clear') }}</a-button>
                </div>
              </div>
            </template>
            <template v-else-if="currentCategory?.type==='period'">
              <div class="space-y-3">
                <a-range-picker class="w-full" v-model:value="periodValue" format="DD/MM/YYYY" valueFormat="YYYY-MM-DD" :allowClear="false" @change="onPeriodChange" />
                <div class="grid grid-cols-2 gap-1">
                  <button v-for="p in visiblePresets" :key="p.key" @click="applyPeriodPreset(p)" :class="['w-full flex items-center justify-between px-3 py-1.5 rounded-lg cursor-pointer transition-colors', isPresetActive(p) ? 'bg-blue-600 !text-white' : 'hover:bg-neutral-100']">
                    <div class="flex items-center gap-2">
                      <span class="text-xs">{{ p.label }}</span>
                      <span v-if="getPresetCount(p.key) !== undefined" :class="['h-4 px-1.5 rounded-full text-[10px] font-semibold flex items-center justify-center', isPresetActive(p) ? 'bg-white text-blue-600' : 'bg-neutral-200 text-neutral-600']">
                        {{ getPresetCount(p.key) }}
                      </span>
                    </div>
                    <span :class="['text-[10px]', isPresetActive(p) ? 'opacity-90' : 'opacity-70']">{{ p.hint }}</span>
                  </button>
                </div>
                <div class="flex justify-end">
                  <a-button size="middle" class="py-2 rounded-xl" @click="clearPeriod">{{ t('common.clear') }}</a-button>
                </div>
              </div>
            </template>
            <template v-else-if="currentCategory?.type==='hours'">
              <div class="space-y-3">
                <div class="flex items-center gap-2">
                  <a-time-picker :value="addHourBind" format="HH:mm" :allowClear="false" @change="onAddHourChange" />
                  <a-button type="primary" size="middle" class="py-2 rounded-xl" @click="addHour">{{ t('common.add') }}</a-button>
                </div>
                <div class="flex flex-wrap gap-2">
                  <button v-for="h in hoursList" :key="h" @click="removeHour(h)" class="h-7 px-2 rounded-lg bg-neutral-100 border border-neutral-200 text-sm flex items-center gap-2">
                    <span>{{ h }}</span>
                    <Icon name="X" class="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </template>
            <template v-else-if="currentCategory?.type==='time_range'">
              <div class="space-y-3">
                <div class="grid grid-cols-1 md:grid-cols-2 gap-2">
                  <a-time-picker class="w-full" :value="startBind" format="HH:mm" :allowClear="false" @change="onStartTimeChange" />
                  <a-time-picker class="w-full" :value="endBind" format="HH:mm" :allowClear="false" @change="onEndTimeChange" />
                </div>
                <div class="flex justify-end gap-2">
                  <a-button size="middle" class="py-2 rounded-xl" @click="clearTimeRange">{{ t('common.clear') }}</a-button>
                  <a-button type="primary" size="middle" class="py-2 rounded-xl" @click="applyTimeRange">{{ t('common.apply') }}</a-button>
                </div>
              </div>
            </template>
          </div>
        </div>
      </div>
    </div>
  </div>
  </template>

<script setup lang="ts">
import { useDebounceFn } from '@common/utils/debounce'
import Icon from '../../Icon.vue'
import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'
import FieldInput from '@/components/forms/FieldInput.vue'
dayjs.extend(customParseFormat)
import { computed, ref, watch } from 'vue'
import SecondaryButton from '@buttons/SecondaryButton.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

type Option = { value: string; label?: string; icon?: string; count?: number }
type PredefinedPeriod = { key: string; label: string; hint: string; startDate: string; endDate: string }
type Category = { key: string; label?: string; title?: string; icon?: string; type: 'options'|'date'|'time'|'period'|'hours'|'time_range'; selection?: 'single'|'multiple'; searchable?: boolean; searchPlaceholder?: string; options?: Option[]; predefinedPeriods?: PredefinedPeriod[] }
const props = defineProps<{ categories: Category[]; modelValue: Record<string, any>; searchInput: string; searchPlaceholder?: string; counts?: Record<string, any> }>()
const emit = defineEmits(['update:modelValue','clear','update:searchInput'])

const baseCats = computed<Category[]>(() => {
  const src: any = (props as any).categories
  const arr = Array.isArray(src) ? src : (Array.isArray(src?.value) ? src.value : [])
  return (arr || []).filter(Boolean)
})
const computedCategories = computed(() => {
  const hasResumo = baseCats.value.some(c => c.key === 'resumo')
  const resumo = { key:'resumo', label: t('filters.summary'), icon:'Filter', type:'summary', title: t('filters.summary') } as any
  return hasResumo ? baseCats.value : [resumo, ...baseCats.value]
})

const updateSearch = useDebounceFn((val: string) => { emit('update:searchInput', val) }, 400)

const active = ref('resumo')
const q = ref('')
const currentCategory = computed<Category | undefined>(() => computedCategories.value.find(c => c.key===active.value))

const state = ref({ ...props.modelValue })
watch(() => props.modelValue, v => { state.value = { ...v } })

const isMultiple = computed(() => currentCategory.value?.selection === 'multiple')
const options = computed(() => currentCategory.value?.options || [])
const filteredOptions = computed(() => {
  const opts = options.value
  const search = q.value || ''
  if (!search) return opts
  const s = search.toLowerCase()
  return opts.filter(o => (o.label||'').toLowerCase().includes(s))
})

function toggleOption(opt){
  const key = currentCategory.value?.key
  if (!key) return
  const cur = state.value[key]
  if (isMultiple.value){
    const arr = Array.isArray(cur) ? cur.slice() : []
    const i = arr.indexOf(opt.value)
    if (i >= 0) {
      arr.splice(i,1)
    } else {
      arr.push(opt.value)
    }
    state.value = { ...state.value, [key]: arr }
  } else {
    state.value = { ...state.value, [key]: opt.value }
  }
  emit('update:modelValue', state.value)
}
function isActive(opt){
  const key = currentCategory.value?.key
  const cur = key ? state.value[key] : undefined
  return isMultiple.value ? Array.isArray(cur) && cur.includes(opt.value) : cur === opt.value
}


function clearAll(){
  const next: any = {}
  computedCategories.value.forEach(c => {
    if (c.key === 'resumo') return
    if (c.type === 'options') next[c.key] = (c.selection === 'multiple') ? [] : ''
    else if (c.type === 'date') next[c.key] = ''
    else if (c.type === 'time') next[c.key] = ''
    else if (c.type === 'period') next[c.key] = []
    else if (c.type === 'time_range') next[c.key] = { start:'', end:'' }
    else if (c.type === 'hours') next[c.key] = []
  })
  state.value = next
  emit('update:modelValue', state.value)
  emit('update:searchInput', '')
  emit('clear')
}

const hasActiveCurrent = computed(() => {
  const c = currentCategory.value
  if (!c || c.key==='resumo') return false
  const v = state.value[c.key]
  if (Array.isArray(v)) return v.length>0
  if (typeof v==='object' && v) return !!(v.start || v.end)
  return !!v
})
function clearCurrent(){ removeCategory(currentCategory.value?.key || '') }

const dateValue = ref('')
watch(() => state.value[currentCategory.value?.key || ''], v => { if (currentCategory.value?.type==='date') dateValue.value = v || '' })
function onDateChange(date){
  const key = currentCategory.value?.key
  if (!key) return
  const v = date ? (typeof date === 'string' ? date : date.format('YYYY-MM-DD')) : ''
  state.value = { ...state.value, [key]: v }
  emit('update:modelValue', state.value)
}
function clearDate(){ onDateChange('') }

const timeDayjs = computed(() => {
  const key = currentCategory.value?.key
  const v = key ? state.value[key] : undefined
  return v ? dayjs(v, 'HH:mm') : null
})
function onTimeChange(date){
  const key = currentCategory.value?.key
  if (!key) return
  const v = date ? date.format('HH:mm') : ''
  state.value = { ...state.value, [key]: v }
  emit('update:modelValue', state.value)
}
function clearTime(){ onTimeChange(null) }

const periodValue = ref<string[] | null>(null)
watch(() => state.value[currentCategory.value?.key || ''], v => { if (currentCategory.value?.type==='period') periodValue.value = v || null })
function onPeriodChange(dates){
  const key = currentCategory.value?.key
  if (!key) return
  const [s,e] = Array.isArray(dates) ? dates : []
  const start = s ? (typeof s==='string' ? s : s.format('YYYY-MM-DD')) : ''
  const end = e ? (typeof e==='string' ? e : e.format('YYYY-MM-DD')) : ''
  state.value = { ...state.value, [key]: (start && end) ? [start,end] : [] }
  emit('update:modelValue', state.value)
}
function clearPeriod(){ const k = currentCategory.value?.key; if (k) { state.value = { ...state.value, [k]: [] }; emit('update:modelValue', state.value) } }

function getPresetsForCategory(c) {
  if (!c) return []
  if (c.predefinedPeriods && c.predefinedPeriods.length > 0) {
    return c.predefinedPeriods.map((p) => ({
      key: p.key,
      label: p.label,
      hint: p.hint,
      range: [dayjs(p.startDate), dayjs(p.endDate)]
    }))
  }

  // Fallback para períodos hardcoded (compatibilidade)
  const isSunday = dayjs().day() === 0
  const presets = [
    { key:'hoje', label:t('period.today'), hint:t('period.oneDay'), range:[dayjs().startOf('day'), dayjs().endOf('day')] },
    { key:'ontem', label:t('period.yesterday'), hint:t('period.oneDay'), range:[dayjs().subtract(1,'day').startOf('day'), dayjs().subtract(1,'day').endOf('day')] },
    { key:'ult_7', label:t('period.last7Days'), hint:t('period.sevenDays'), range:[dayjs().subtract(6,'day').startOf('day'), dayjs().endOf('day')] },
    { key:'semana', label:t('period.thisWeek'), hint:t('period.monSun'), range:[dayjs().startOf('week'), dayjs().endOf('week')] },
    { key:'mes', label:t('period.thisMonth'), hint:t('period.firstLast'), range:[dayjs().startOf('month'), dayjs().endOf('month')] }
  ]
  return isSunday ? presets.filter(p => p.key!=='semana') : presets
}

const visiblePresets = computed(() => getPresetsForCategory(currentCategory.value))
function applyPeriodPreset(p){
  const k = currentCategory.value?.key
  if (!k) return
  const start = p.range[0].format('YYYY-MM-DD')
  const end = p.range[1].format('YYYY-MM-DD')
  periodValue.value = [start, end]
  state.value = { ...state.value, [k]: [start, end] }
  emit('update:modelValue', state.value)
}
function isPresetActive(p) {
  const k = currentCategory.value?.key
  const v = k ? state.value[k] : undefined
  if (!Array.isArray(v) || v.length !== 2) return false

  const startMatch = v[0] === p.range[0].format('YYYY-MM-DD')
  const endMatch = v[1] === p.range[1].format('YYYY-MM-DD')
  return startMatch && endMatch
}

function getPresetCount(presetKey: string) {
  const k = currentCategory.value?.key
  if (!k || !props.counts) return undefined
  return props.counts[k]?.[presetKey]
}

const startBind = computed(() => {
  const k = currentCategory.value?.key
  const v = k ? state.value[k] : undefined
  const s = v?.start || v?.[0] || ''
  return s ? dayjs(s, 'HH:mm') : null
})
const endBind = computed(() => {
  const k = currentCategory.value?.key
  const v = k ? state.value[k] : undefined
  const e = v?.end || v?.[1] || ''
  return e ? dayjs(e, 'HH:mm') : null
})
function onStartTimeChange(date){
  const key = currentCategory.value?.key
  if (!key) return
  const v = state.value[key] || {}
  const s = date ? date.format('HH:mm') : ''
  const next = Array.isArray(v) ? [s, v?.[1] || ''] : { start: s, end: v?.end || '' }
  state.value = { ...state.value, [key]: next }
}
function onEndTimeChange(date){
  const key = currentCategory.value?.key
  if (!key) return
  const v = state.value[key] || {}
  const e = date ? date.format('HH:mm') : ''
  const next = Array.isArray(v) ? [v?.[0] || '', e] : { start: v?.start || '', end: e }
  state.value = { ...state.value, [key]: next }
}
function clearTimeRange(){
  const key = currentCategory.value?.key
  if (!key) return
  state.value = { ...state.value, [key]: { start:'', end:'' } }
  emit('update:modelValue', state.value)
}
function applyTimeRange(){ emit('update:modelValue', state.value) }

function formatDateBr(dateStr: string) {
  if (!dateStr) return ''
  const d = dayjs(dateStr, 'YYYY-MM-DD', true)
  if (d.isValid()) return d.format('DD/MM/YYYY')
  const parsed = dayjs(dateStr)
  return parsed.isValid() ? parsed.format('DD/MM/YYYY') : dateStr
}

function formatPeriodBr(value: any) {
  if (!Array.isArray(value) || value.length !== 2) return ''
  const [start, end] = value
  return [formatDateBr(start), formatDateBr(end)].join(' - ')
}

const activeSummaryGroups = computed(() => {
  const res: any[] = []
  
  if (props.searchInput && props.searchInput.trim().length > 0) {
    res.push({
      key: 'search',
      label: t('common.search', 'Busca'),
      icon: 'Search',
      type: 'search',
      items: [{
        id: 'search_term',
        value: props.searchInput,
        label: `"${props.searchInput}"`
      }]
    })
  }

  computedCategories.value.forEach(c => {
    if (c.key === 'resumo') return
    const v = state.value[c.key]
    if (v === undefined || v === null || (Array.isArray(v) && v.length === 0) || (typeof v === 'object' && !Array.isArray(v) && !v.start && !v.end)) return

    const group = {
      key: c.key,
      label: c.title || c.label,
      icon: c.icon,
      type: c.type,
      items: [] as any[]
    }

    if (c.type === 'options') {
      const opts = c.options || []
      if (Array.isArray(v)) {
        group.items = v.map(val => ({
          id: val,
          value: val,
          label: opts.find(o => o.value === val)?.label || val
        }))
      } else {
        group.items = [{
          id: v,
          value: v,
          label: opts.find(o => o.value === v)?.label || v
        }]
      }
    } else {
      let label = ''
      if (c.type === 'date') label = formatDateBr(v)
      else if (c.type === 'time') label = v
      else if (c.type === 'period') {
         const presets = getPresetsForCategory(c)
         const matched = presets.find(p => {
            if (!Array.isArray(v) || v.length < 2) return false
            const pStart = p.range[0].format('YYYY-MM-DD')
            const pEnd = p.range[1].format('YYYY-MM-DD')
            return v[0] === pStart && v[1] === pEnd
         })
         label = matched ? `${matched.label} - ${formatPeriodBr(v)}` : formatPeriodBr(v)
      }
      else if (c.type === 'time_range') {
        const s = Array.isArray(v) ? v[0] : v?.start
        const e = Array.isArray(v) ? v[1] : v?.end
        label = [s || '--:--', e || '--:--'].join(' - ')
      } else if (c.type === 'hours') {
         if (Array.isArray(v)) {
            group.items = v.map(h => ({ id: h, value: h, label: h }))
            res.push(group)
            return
         }
      }

      if (c.type !== 'hours') {
         group.items.push({ id: 'single', value: v, label })
      }
    }
    res.push(group)
  })
  return res
})

function removeCategory(key){
  if (key === 'search') {
    emit('update:searchInput', '')
    return
  }
  const next = { ...state.value }
  delete next[key]
  state.value = next
  emit('update:modelValue', state.value)
}

function removeItem(groupKey, item) {
  if (groupKey === 'search') {
    emit('update:searchInput', '')
    return
  }
  const c = computedCategories.value.find(cat => cat.key === groupKey)
  if (!c) return

  if ((c.type === 'options' && c.selection === 'multiple') || c.type === 'hours') {
     const v = state.value[groupKey]
     if (Array.isArray(v)) {
        const next = v.filter(x => x !== item.value)
        state.value = { ...state.value, [groupKey]: next }
        emit('update:modelValue', state.value)
     }
  } else {
     removeCategory(groupKey)
  }
}



function categoryActiveCount(cat){
  const v = state.value[cat.key]
  if (cat.key==='resumo') return 0
  if (cat.type==='options'){
    if (Array.isArray(v)) return v.length
    return v ? 1 : 0
  }
  if (cat.type==='date') return v ? 1 : 0
  if (cat.type==='time') return v ? 1 : 0
  if (cat.type==='period') return Array.isArray(v) ? (v.length ? 1 : 0) : 0
  if (cat.type==='time_range'){
    if (Array.isArray(v)) return (v[0] || v[1]) ? 1 : 0
    return (v?.start || v?.end) ? 1 : 0
  }
  if (cat.type==='hours') return Array.isArray(v) ? v.length : 0
  return 0
}

const totalActiveCount = computed(() => {
  let count = computedCategories.value.reduce((acc, cat) => {
    if (cat.key === 'resumo') return acc
    return acc + categoryActiveCount(cat)
  }, 0)
  if (props.searchInput && props.searchInput.trim().length > 0) {
    count++
  }
  return count
})



// Compatibilidade para templates que usam removeFilter


const removeFilter = removeCategory
const addHour = () => {
  const k = currentCategory.value?.key
  if (!k) return
  const v = state.value[k]
  const arr = Array.isArray(v) ? v.slice() : []
  if (pendingHour.value && !arr.includes(pendingHour.value)) arr.push(pendingHour.value)
  state.value = { ...state.value, [k]: arr }
  emit('update:modelValue', state.value)
}
const removeHour = (h) => {
  const k = currentCategory.value?.key
  if (!k) return
  const v = state.value[k]
  const arr = Array.isArray(v) ? v.slice() : []
  const i = arr.indexOf(h)
  if (i>=0) arr.splice(i,1)
  state.value = { ...state.value, [k]: arr }
  emit('update:modelValue', state.value)
}
const hoursList = computed(() => {
  const k = currentCategory.value?.key
  const v = k ? state.value[k] : undefined
  return Array.isArray(v) ? v : []
})
const pendingHour = ref('')
const addHourBind = computed(() => pendingHour.value ? dayjs(pendingHour.value, 'HH:mm') : null)
function onAddHourChange(date){ pendingHour.value = date ? date.format('HH:mm') : '' }
</script>
