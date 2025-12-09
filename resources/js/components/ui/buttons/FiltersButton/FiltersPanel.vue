<template>
  <div class="w-[760px]">
    <div class="flex items-center justify-between px-3 py-2 border-b border-neutral-200">
      <div class="text-sm font-semibold">{{ currentCategory?.title || currentCategory?.label || 'Filtros' }}</div>
      <button class="text-sm text-blue-600 hover:text-blue-700" @click="clearAll">Limpar filtros</button>
    </div>
    <div class="grid grid-cols-[220px_1px_1fr] h-[360px]">
      <div class="p-3">
        <div class="space-y-1">
          <button v-for="cat in computedCategories" :key="cat.key" @click="active=cat.key"
                  :class="['w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm', active===cat.key ? 'bg-blue-600 text-white' : 'hover:bg-neutral-100']">
            <Icon :name="cat.icon || 'Filter'" class="w-4 h-4" />
            <span>{{ cat.label }}</span>
          </button>
        </div>
      </div>
      <div class="bg-neutral-100/60"></div>
      <div class="p-3 overflow-y-auto">
        <div v-if="active==='resumo'" class="space-y-2">
          <div v-if="activeSummary.length===0" class="h-full flex items-center justify-center text-center text-sm text-neutral-500">
            <div>
              <Icon name="Filter" class="w-8 h-8 mx-auto text-neutral-300" />
              <div class="mt-2 font-medium">Nenhum filtro ativo</div>
              <div class="text-xs">Selecione uma categoria ao lado para começar</div>
            </div>
          </div>
          <div v-else class="flex flex-wrap gap-2">
            <button v-for="it in activeSummary" :key="it.key"
                    class="h-7 px-2 rounded-lg bg-neutral-100 border border-neutral-200 text-sm flex items-center gap-2"
                    @click="removeFilter(it.key)">
              <Icon :name="it.icon || 'Tag'" class="w-4 h-4" />
              <span>{{ it.label }}</span>
              <Icon name="X" class="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
        <div v-else>
          <div class="flex items-center justify-between">
            <div class="text-sm font-semibold">{{ currentCategory?.title || currentCategory?.label }}</div>
          </div>
          <div v-if="currentCategory?.searchable" class="mt-3">
            <div class="relative">
              <Icon name="Search" class="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-400" />
              <input type="text" v-model="q" :placeholder="currentCategory.searchPlaceholder || 'Buscar...'" class="w-full h-9 rounded-lg bg-neutral-100 pl-9 pr-3 text-sm outline-none" />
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
                  <a-button size="middle" class="py-2 rounded-xl" @click="clearDate">Limpar</a-button>
                </div>
              </div>
            </template>
            <template v-else-if="currentCategory?.type==='time'">
              <div class="space-y-3">
                <a-time-picker class="w-full" :value="timeDayjs" format="HH:mm" :allowClear="false" @change="onTimeChange" />
                <div class="flex justify-end">
                  <a-button size="middle" class="py-2 rounded-xl" @click="clearTime">Limpar</a-button>
                </div>
              </div>
            </template>
            <template v-else-if="currentCategory?.type==='period'">
              <div class="space-y-3">
                <a-range-picker class="w-full" v-model:value="periodValue" format="DD/MM/YYYY" valueFormat="YYYY-MM-DD" :allowClear="false" @change="onPeriodChange" />
                <div class="flex justify-end">
                  <a-button size="middle" class="py-2 rounded-xl" @click="clearPeriod">Limpar</a-button>
                </div>
              </div>
            </template>
            <template v-else-if="currentCategory?.type==='time_range'">
              <div class="space-y-3">
                <div class="grid grid-cols-2 gap-2">
                  <a-time-picker class="w-full" :value="startBind" format="HH:mm" :allowClear="false" @change="onStartTimeChange" />
                  <a-time-picker class="w-full" :value="endBind" format="HH:mm" :allowClear="false" @change="onEndTimeChange" />
                </div>
                <div class="flex justify-end gap-2">
                  <a-button size="middle" class="py-2 rounded-xl" @click="clearTimeRange">Limpar</a-button>
                  <a-button type="primary" size="middle" class="py-2 rounded-xl" @click="applyTimeRange">Aplicar</a-button>
                </div>
              </div>
            </template>
          </div>
        </div>
      </div>
    </div>
  </div>
  </template>

<script setup>
import Icon from '../../Icon.vue'
import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'
dayjs.extend(customParseFormat)
import { computed, ref, watch } from 'vue'

const props = defineProps({
  categories: { type: Array, default: () => [] },
  modelValue: { type: Object, default: () => ({}) }
})
const emit = defineEmits(['update:modelValue','clear'])

const baseCats = computed(() => (props.categories || []).filter(Boolean))
const computedCategories = computed(() => {
  const hasResumo = baseCats.value.some(c => c.key === 'resumo')
  const resumo = { key:'resumo', label:'Resumo', icon:'Filter', type:'summary', title:'Resumo' }
  return hasResumo ? baseCats.value : [resumo, ...baseCats.value]
})

const active = ref('resumo')
const q = ref('')
const currentCategory = computed(() => computedCategories.value.find(c => c.key===active.value))

const state = ref({ ...props.modelValue })
watch(() => props.modelValue, v => { state.value = { ...v } })

const isMultiple = computed(() => currentCategory.value?.selection === 'multiple')
const options = computed(() => currentCategory.value?.options || [])
const filteredOptions = computed(() => {
  const opts = options.value
  if (!currentCategory.value?.searchable || !q.value) return opts
  const s = q.value.toLowerCase()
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
  const cur = state.value[key]
  return isMultiple.value ? Array.isArray(cur) && cur.includes(opt.value) : cur === opt.value
}

function removeFilter(key){
  const next = { ...state.value }
  delete next[key]
  state.value = next
  emit('update:modelValue', state.value)
}
function clearAll(){
  state.value = {}
  emit('update:modelValue', state.value)
  emit('clear')
}

const dateValue = ref('')
watch(() => state.value[currentCategory.value?.key || ''], v => { if (currentCategory.value?.type==='date') dateValue.value = v || '' })
function onDateChange(date){
  const key = currentCategory.value?.key
  const v = date ? (typeof date === 'string' ? date : date.format('YYYY-MM-DD')) : ''
  state.value = { ...state.value, [key]: v }
  emit('update:modelValue', state.value)
}
function clearDate(){ onDateChange('') }

const timeDayjs = computed(() => {
  const key = currentCategory.value?.key
  const v = state.value[key]
  return v ? dayjs(v, 'HH:mm') : null
})
function onTimeChange(date){
  const key = currentCategory.value?.key
  const v = date ? date.format('HH:mm') : ''
  state.value = { ...state.value, [key]: v }
  emit('update:modelValue', state.value)
}
function clearTime(){ onTimeChange(null) }

const periodValue = ref(null)
watch(() => state.value[currentCategory.value?.key || ''], v => { if (currentCategory.value?.type==='period') periodValue.value = v || null })
function onPeriodChange(dates){
  const key = currentCategory.value?.key
  const [s,e] = Array.isArray(dates) ? dates : []
  const start = s ? (typeof s==='string' ? s : s.format('YYYY-MM-DD')) : ''
  const end = e ? (typeof e==='string' ? e : e.format('YYYY-MM-DD')) : ''
  state.value = { ...state.value, [key]: (start && end) ? [start,end] : [] }
  emit('update:modelValue', state.value)
}
function clearPeriod(){ state.value = { ...state.value, [currentCategory.value?.key]: [] }; emit('update:modelValue', state.value) }

const startBind = computed(() => {
  const v = state.value[currentCategory.value?.key]
  const s = v?.start || v?.[0] || ''
  return s ? dayjs(s, 'HH:mm') : null
})
const endBind = computed(() => {
  const v = state.value[currentCategory.value?.key]
  const e = v?.end || v?.[1] || ''
  return e ? dayjs(e, 'HH:mm') : null
})
function onStartTimeChange(date){
  const key = currentCategory.value?.key
  const v = state.value[key] || {}
  const s = date ? date.format('HH:mm') : ''
  const next = Array.isArray(v) ? [s, v?.[1] || ''] : { start: s, end: v?.end || '' }
  state.value = { ...state.value, [key]: next }
}
function onEndTimeChange(date){
  const key = currentCategory.value?.key
  const v = state.value[key] || {}
  const e = date ? date.format('HH:mm') : ''
  const next = Array.isArray(v) ? [v?.[0] || '', e] : { start: v?.start || '', end: e }
  state.value = { ...state.value, [key]: next }
}
function clearTimeRange(){
  const key = currentCategory.value?.key
  state.value = { ...state.value, [key]: { start:'', end:'' } }
  emit('update:modelValue', state.value)
}
function applyTimeRange(){ emit('update:modelValue', state.value) }

const activeSummary = computed(() => {
  const res = []
  computedCategories.value.forEach(c => {
    if (c.key==='resumo') return
    const v = state.value[c.key]
    if (v===undefined || v===null || (Array.isArray(v) && v.length===0) || (typeof v==='object' && !Array.isArray(v) && !v.start && !v.end)) return
    let label = ''
    if (c.type==='options'){
      const opts = c.options || []
      if (Array.isArray(v)) label = v.map(x => (opts.find(o => o.value===x)?.label || x)).join(', ')
      else label = opts.find(o => o.value===v)?.label || v
    } else if (c.type==='date'){
      label = v
    } else if (c.type==='time'){
      label = v
    } else if (c.type==='period'){
      label = Array.isArray(v) ? v.join(' - ') : ''
    } else if (c.type==='time_range'){
      const s = Array.isArray(v) ? v[0] : v?.start
      const e = Array.isArray(v) ? v[1] : v?.end
      label = [s||'--:--', e||'--:--'].join(' - ')
    }
    res.push({ key: c.key, label, icon: c.icon, type: c.type })
  })
  return res
})
</script>

