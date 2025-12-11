<template>
  <GlobalButton v-bind="$attrs" :label="label" icon="Calendar" color="neutral" appearance="soft" popover caret>
    <template #popover>
      <div class="w-[420px]" ref="pickerWrap">
        <div>
          <a-range-picker
            class="w-full"
            v-model:value="rpValue"
            @change="onRangeChange"
            @calendarChange="onCalendarChange"
            :allowClear="false"
            popupClassName="period-picker-centered"
            
            format="DD/MM/YYYY"
            valueFormat="YYYY-MM-DD"
            v-model:open="rpOpen"
            ref="rpRef"
            :key="rpKey"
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
  </GlobalButton>
</template>

<script setup>
import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'
import localizedFormat from 'dayjs/plugin/localizedFormat'
import updateLocale from 'dayjs/plugin/updateLocale'
import { computed, ref, watch, nextTick } from 'vue'
import Icon from '../Icon.vue'
import GlobalButton from './GlobalButton.vue'
import { useI18n } from 'vue-i18n'
dayjs.extend(localizedFormat)
dayjs.extend(updateLocale)
dayjs.extend(customParseFormat)
import 'dayjs/locale/pt-br'
dayjs.updateLocale('pt-br', { weekStart: 1 })

const { t } = useI18n()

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
  { key:'hoje', label:t('period.today'), hint:t('period.oneDay'), range:[dayjs().startOf('day'), dayjs().endOf('day')] },
  { key:'ontem', label:t('period.yesterday'), hint:t('period.oneDay'), range:[dayjs().subtract(1,'day').startOf('day'), dayjs().subtract(1,'day').endOf('day')] },
  { key:'antes_ontem', label:t('period.beforeYesterday'), hint:t('period.oneDay'), range:[dayjs().subtract(2,'day').startOf('day'), dayjs().subtract(2,'day').endOf('day')] },
  { key:'ult_3', label:t('period.last3Days'), hint:t('period.threeDays'), range:[dayjs().subtract(2,'day').startOf('day'), dayjs().endOf('day')] },
  { key:'ult_7', label:t('period.last7Days'), hint:t('period.sevenDays'), range:[dayjs().subtract(6,'day').startOf('day'), dayjs().endOf('day')] },
  { key:'semana', label:t('period.thisWeek'), hint:t('period.monSun'), range:[startOfWeek(), endOfWeek()] },
  { key:'ult_15', label:t('period.last15Days'), hint:t('period.fifteenDays'), range:[dayjs().subtract(14,'day').startOf('day'), dayjs().endOf('day')] },
  { key:'mes', label:t('period.thisMonth'), hint:t('period.firstLast'), range:[startOfMonth(), endOfMonth()] },
  { key:'ano', label:t('period.thisYear'), hint:t('period.janDec'), range:[startOfYear(), endOfYear()] },
]

const isSunday = dayjs().day() === 0
const visiblePresets = computed(() => isSunday ? presets.filter(p => p.key !== 'semana') : presets)

const pickerWrap = ref(null)
const rpOpen = ref(false)
const rpKey = ref(0)
const rpRef = ref(null)
const rpValue = ref(null)

function applyPreset(p){
  rpValue.value = [p.range[0].format('YYYY-MM-DD'), p.range[1].format('YYYY-MM-DD')]
  emit('update:modelValue', { start: p.range[0].toDate(), end: p.range[1].toDate(), key: p.key })
  rpOpen.value = false
  nextTick(() => window.dispatchEvent(new CustomEvent('global-popover-open', { detail: 'force-close' })))
}

function isPresetActive(p){
  const v = props.modelValue
  return sameDay(v.start, p.range[0]) && sameDay(v.end, p.range[1])
}
function presetButtonClasses(p){
  return isPresetActive(p) ? 'bg-blue-600 text-white' : 'hover:bg-neutral-100 dark:hover:bg-blue-900 dark:hover:text-white'
}
function presetLabelClasses(p){
  return isPresetActive(p) ? 'text-white' : ''
}
function presetHintClasses(p){
  return isPresetActive(p) ? 'text-white/90' : 'text-neutral-500'
}

function onRangeChange(dates, dateStrings){
  const [s,e] = Array.isArray(dates) ? dates : []
  const [ss,ee] = Array.isArray(dateStrings) ? dateStrings : []
  const start = s && typeof s?.toDate === 'function' ? s.toDate() : (ss ? dayjs(ss, 'DD/MM/YYYY').toDate() : null)
  const end = e && typeof e?.toDate === 'function' ? e.toDate() : (ee ? dayjs(ee, 'DD/MM/YYYY').toDate() : null)
  if (!start || !end) return
  emit('update:modelValue', { start, end, key: 'custom' })
  rpOpen.value = false
  rpKey.value += 1
  nextTick(() => {
    try {
      const inputs = rpRef.value?.$el?.querySelectorAll('.ant-picker-input input') || []
      inputs.forEach((el) => el.blur())
    } catch {}
    setTimeout(() => {
      try { window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })) } catch {}
      window.dispatchEvent(new CustomEvent('global-popover-open', { detail: 'force-close' }))
    }, 0)
  })
}


function onCalendarChange(dates, dateStrings){
  const [s,e] = Array.isArray(dates) ? dates : []
  const [ss,ee] = Array.isArray(dateStrings) ? dateStrings : []
  const start = s && typeof s?.toDate === 'function' ? s.toDate() : (ss ? dayjs(ss, 'DD/MM/YYYY').toDate() : null)
  const end = e && typeof e?.toDate === 'function' ? e.toDate() : (ee ? dayjs(ee, 'DD/MM/YYYY').toDate() : null)
  if (!start || !end) return
  emit('update:modelValue', { start, end, key: 'custom' })
  // não fechar no calendarChange; aguardar evento change final
}

function sameDay(a,b){ return a && b && dayjs(a).isValid() && dayjs(b).isValid() && dayjs(a).isSame(b, 'day') }

function formatRangeText(start, end){
  if (!start || !end) return ''
  const ds = dayjs(start)
  const de = dayjs(end)
  if (!ds.isValid() || !de.isValid()) return ''
  const same = ds.isSame(de, 'day')
  const s = ds.format('DD/MM/YYYY')
  const e = de.format('DD/MM/YYYY')
  return same ? s : `${s} - ${e}`
}

const label = computed(() => {
  const v = props.modelValue
  const text = formatRangeText(v.start, v.end)
  const match = presets.find(p => sameDay(v.start, p.range[0]) && sameDay(v.end, p.range[1]))
  if (match && text) return `${match.label} • ${text}`
  if (match) return match.label
  return text || t('period.select')
})

watch(() => props.modelValue, (v) => {
  const ds = v?.start ? dayjs(v.start) : null
  const de = v?.end ? dayjs(v.end) : null
  rpValue.value = (ds && de && ds.isValid() && de.isValid()) ? [ds.format('YYYY-MM-DD'), de.format('YYYY-MM-DD')] : null
}, { immediate: true })

// removed single date change handlers in favor of range picker

// uso de botões custom para presets
 </script>
