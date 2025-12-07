<template>
  <a-popover v-model:open="open" placement="bottomRight" trigger="click">
    <template #content>
      <div class="w-[420px]" ref="pickerWrap">
        <div>
          <a-range-picker
            class="w-full"
            :value="rangeValue"
            @change="onRangeChange"
            :allowClear="false"
            popupClassName="period-picker-centered"
            :getPopupContainer="getPickerContainer"
          />
        </div>
        <div class="space-y-1">
          <button v-for="p in visiblePresets" :key="p.key" @click="applyPreset(p)" :class="['w-full flex items-center justify-between px-3 py-1.5 rounded-lg cursor-pointer', presetButtonClasses(p)]">
            <span :class="['text-sm', presetLabelClasses(p)]">{{ p.label }}</span>
            <span :class="['text-xs', presetHintClasses(p)]">{{ p.hint }}</span>
          </button>
        </div>
      </div>
    </template>
    <a-button class="py-2 rounded-xl font-semibold" size="middle">
      <template #icon>
        <span class="anticon"><Icon name="Calendar" class="w-4 h-4 -mt-[7.5px] -ml-[7px]" /></span>
      </template>
      <span class="-mt-[5px] mb-[5px] -mr-[7px] font-semibold">{{ label }}</span>
      <span class="anticon"><Icon name="ChevronDown" :class="['w-[15px] h-[15px] ml-2 -mt-[7px]  translate-y-[1px] transition-transform duration-200 ease-out', open ? 'rotate-180' : 'rotate-0']" /></span>
    </a-button>
  </a-popover>
</template>

<script setup>
import dayjs from 'dayjs'
import localizedFormat from 'dayjs/plugin/localizedFormat'
import updateLocale from 'dayjs/plugin/updateLocale'
import { computed, ref } from 'vue'
const open = ref(false)
import Icon from '../Icon.vue'
dayjs.extend(localizedFormat)
dayjs.extend(updateLocale)
import 'dayjs/locale/pt-br'
dayjs.updateLocale('pt-br', { weekStart: 1 })

const props = defineProps({
  modelValue: { type: Object, default: () => ({ start: null, end: null, key: 'custom' }) }
})
const emit = defineEmits(['update:modelValue'])

function startOfWeek() { return dayjs().startOf('week') }
function endOfWeek() { return dayjs().endOf('week') }
function startOfMonth() { return dayjs().startOf('month') }
function endOfMonth() { return dayjs().endOf('month') }
function startOfYear() { return dayjs().startOf('year') }
function endOfYear() { return dayjs().endOf('year') }

const presets = [
  { key:'hoje', label:'Hoje', hint:'1 dia', range:[dayjs().startOf('day'), dayjs().endOf('day')] },
  { key:'ontem', label:'Ontem', hint:'1 dia', range:[dayjs().subtract(1,'day').startOf('day'), dayjs().subtract(1,'day').endOf('day')] },
  { key:'antes_ontem', label:'Antes de ontem', hint:'1 dia', range:[dayjs().subtract(2,'day').startOf('day'), dayjs().subtract(2,'day').endOf('day')] },
  { key:'ult_3', label:'Últimos 3 dias', hint:'3 dias', range:[dayjs().subtract(2,'day').startOf('day'), dayjs().endOf('day')] },
  { key:'ult_7', label:'Últimos 7 dias', hint:'7 dias', range:[dayjs().subtract(6,'day').startOf('day'), dayjs().endOf('day')] },
  { key:'semana', label:'Esta semana', hint:'seg-dom', range:[startOfWeek(), endOfWeek()] },
  { key:'ult_15', label:'Últimos 15 dias', hint:'15 dias', range:[dayjs().subtract(14,'day').startOf('day'), dayjs().endOf('day')] },
  { key:'mes', label:'Este mês', hint:'1º-último', range:[startOfMonth(), endOfMonth()] },
  { key:'ano', label:'Este ano', hint:'jan-dez', range:[startOfYear(), endOfYear()] },
]

const isSunday = dayjs().day() === 0
const visiblePresets = computed(() => isSunday ? presets.filter(p => p.key !== 'semana') : presets)

const pickerWrap = ref(null)
function getPickerContainer(){ return pickerWrap.value }

function applyPreset(p){
  emit('update:modelValue', { start: p.range[0].toDate(), end: p.range[1].toDate(), key: p.key })
  open.value = false
}

function isPresetActive(p){
  const v = props.modelValue
  return sameDay(v.start, p.range[0]) && sameDay(v.end, p.range[1])
}
function presetButtonClasses(p){
  return isPresetActive(p) ? 'bg-blue-600 text-white' : 'hover:bg-neutral-100'
}
function presetLabelClasses(p){
  return isPresetActive(p) ? 'text-white' : ''
}
function presetHintClasses(p){
  return isPresetActive(p) ? 'text-white/90' : 'text-neutral-500'
}

function onRangeChange(dates){
  const [s,e] = dates || []
  if (!s || !e) return
  emit('update:modelValue', { start: s.toDate(), end: e.toDate(), key: 'custom' })
}

function sameDay(a,b){ return a && b && dayjs(a).isSame(b, 'day') }

function formatRangeText(start, end){
  if (!start || !end) return ''
  const same = dayjs(start).isSame(end, 'day')
  const s = dayjs(start).format('DD/MM/YYYY')
  const e = dayjs(end).format('DD/MM/YYYY')
  return same ? s : `${s} - ${e}`
}

const label = computed(() => {
  const v = props.modelValue
  const text = formatRangeText(v.start, v.end)
  const match = presets.find(p => sameDay(v.start, p.range[0]) && sameDay(v.end, p.range[1]))
  if (match && text) return `${match.label} • ${text}`
  if (match) return match.label
  return text || 'Selecionar período'
})

const rangeValue = computed(() => {
  const v = props.modelValue
  if (v.start && v.end) return [dayjs(v.start), dayjs(v.end)]
  return null
})

// removed single date change handlers in favor of range picker

// uso de botões custom para presets
</script>
