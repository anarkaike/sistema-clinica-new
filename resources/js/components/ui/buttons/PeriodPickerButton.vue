<template>
  <GlobalButton v-bind="$attrs" :label="label" icon="Calendar" color="neutral" appearance="soft" popover caret :loading="loading">
    <template #popover>
      <div class="min-w-[300px] max-w-[350px] !w-[calc(100vw-65px)]" ref="pickerWrap">
        <div>
          <a-range-picker
            class="w-full"
            v-model:value="rpValue"
            @change="onRangeChange"
            @calendarChange="onCalendarChange"
            :allowClear="false"
            popupClassName="period-picker-centered"
            :placeholder="[t('period.startDate'), t('period.endDate')]"
            
            format="DD/MM/YYYY"
            valueFormat="YYYY-MM-DD"
            v-model:open="rpOpen"
            ref="rpRef"
            :key="rpKey"
          />
        </div>
        <div class="space-y-1">
          <button v-for="p in visiblePresets" :key="p.key" @click="applyPreset(p)" :class="['w-full flex items-center justify-between px-3 py-1.5 rounded-lg cursor-pointer', presetButtonClasses(p)]">
            <span :class="['text-sm', presetLabelClasses(p)]">
              {{ p.label }}
            </span>
            <span :class="['text-xs', presetHintClasses(p)]">
              {{ p.hint }}
            </span>
          </button>
        </div>
      </div>
    </template>
  </GlobalButton>
</template>

<script setup>
import { logger } from '@/utils/logger'
import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'
import localizedFormat from 'dayjs/plugin/localizedFormat'
import updateLocale from 'dayjs/plugin/updateLocale'
import { computed, ref, watch, nextTick, onMounted } from 'vue'
import GlobalButton from './GlobalButton.vue'
import { useI18n } from 'vue-i18n'
import { useLocaleStore } from '@stores/locale'

// Configure dayjs plugins
dayjs.extend(localizedFormat)
dayjs.extend(updateLocale)
dayjs.extend(customParseFormat)

// Get i18n instance
const { t, locale } = useI18n()

// Get locale store
const localeStore = useLocaleStore()
const currentLocale = computed(() => localeStore.current || 'pt-BR')

function normalizeLocale(l){
  const map = { 'pt':'pt-BR','en':'en-US','es':'es-ES','fr':'fr-FR','de':'de-DE','it':'it-IT','ja':'ja-JP','zh':'zh-CN' }
  return map[l] || l
}

// Function to load dayjs locale
const loadDayJsLocale = async (localeToLoad) => {
  try {
    // Map locale codes to dayjs format
    const localeMap = {
      'pt-BR': 'pt-br',
      'en-US': 'en',
      'es-ES': 'es',
      'fr-FR': 'fr',
      'de-DE': 'de',
      'it-IT': 'it',
      'ja-JP': 'ja',
      'zh-CN': 'zh-cn'
    }
    
    const dayjsLocale = localeMap[localeToLoad] || localeToLoad.toLowerCase()
    
    const LOCALE_IMPORTS = {
      'pt-br': () => import('dayjs/locale/pt-br'),
      'en': () => import('dayjs/locale/en'),
      'es': () => import('dayjs/locale/es'),
      'fr': () => import('dayjs/locale/fr'),
      'de': () => import('dayjs/locale/de'),
      'it': () => import('dayjs/locale/it'),
      'ja': () => import('dayjs/locale/ja'),
      'zh-cn': () => import('dayjs/locale/zh-cn')
    }
    if (LOCALE_IMPORTS[dayjsLocale]) await LOCALE_IMPORTS[dayjsLocale]()
    
    // Set the locale
    dayjs.locale(dayjsLocale)
    
    // Update week start if needed
    if (['pt-br', 'pt-BR', 'es-ES', 'it-IT', 'fr-FR', 'de-DE'].includes(dayjsLocale)) {
      dayjs.updateLocale(dayjsLocale, { weekStart: 1 })
    }
    
    logger.log(`Day.js locale set to: ${dayjsLocale}`)
    return true
  } catch (error) {
    logger.warn(`Failed to load dayjs locale: ${localeToLoad}`, error)
    // Fallback to 'en' if locale not found
    if (localeToLoad !== 'en') {
      return loadDayJsLocale('en')
    }
    return false
  }
}

// Initialize dayjs locale
onMounted(async () => {
  await loadDayJsLocale(normalizeLocale(currentLocale.value))
})

// Watch for locale changes
watch(currentLocale, async (newLocale) => {
  const norm = normalizeLocale(newLocale)
  await loadDayJsLocale(norm)
  locale.value = norm
}, { immediate: true })

const props = defineProps({
  modelValue: { type: Object, default: () => ({ start: null, end: null, key: 'custom' }) },
  loading: { type: Boolean, default: false },
  tooltipPlacement: { type: String, default: 'bottom' },
})
const emit = defineEmits(['update:modelValue'])

function startOfWeek() { return dayjs().startOf('week') }
function endOfWeek() { return dayjs().endOf('week') }
function startOfMonth() { return dayjs().startOf('month') }
function endOfMonth() { return dayjs().endOf('month') }
function startOfYear() { return dayjs().startOf('year') }
function endOfYear() { return dayjs().endOf('year') }

// Reactive presets that update with locale changes
const presets = computed(() => {
  const now = dayjs()
  return [
    { 
      key: 'hoje', 
      label: t('period.today'), 
      hint: t('period.oneDay'), 
      range: [now.startOf('day'), now.endOf('day')] 
    },
    { 
      key: 'ontem', 
      label: t('period.yesterday'), 
      hint: t('period.oneDay'), 
      range: [now.subtract(1, 'day').startOf('day'), now.subtract(1, 'day').endOf('day')] 
    },
    { 
      key: 'antes_ontem', 
      label: t('period.beforeYesterday'), 
      hint: t('period.oneDay'), 
      range: [now.subtract(2, 'day').startOf('day'), now.subtract(2, 'day').endOf('day')] 
    },
    { 
      key: 'ult_3', 
      label: t('period.last3Days'), 
      hint: t('period.threeDays'), 
      range: [now.subtract(2, 'day').startOf('day'), now.endOf('day')] 
    },
    { 
      key: 'ult_7', 
      label: t('period.last7Days'), 
      hint: t('period.sevenDays'), 
      range: [now.subtract(6, 'day').startOf('day'), now.endOf('day')] 
    },
    { 
      key: 'semana', 
      label: t('period.thisWeek'), 
      hint: t('period.monSun'), 
      range: [startOfWeek(), endOfWeek()] 
    },
    { 
      key: 'ult_15', 
      label: t('period.last15Days'), 
      hint: t('period.fifteenDays'), 
      range: [now.subtract(14, 'day').startOf('day'), now.endOf('day')] 
    },
    { 
      key: 'mes', 
      label: t('period.thisMonth'), 
      hint: t('period.firstLast'), 
      range: [startOfMonth(), endOfMonth()] 
    },
    { 
      key: 'ano', 
      label: t('period.thisYear'), 
      hint: t('period.janDec'), 
      range: [startOfYear(), endOfYear()] 
    },
  ]
})

// Track if today is Sunday to conditionally show/hide week view
const isSunday = computed(() => dayjs().day() === 0)

// Filter out week view on Sundays
const visiblePresets = computed(() => 
  isSunday.value 
    ? presets.value.filter(p => p.key !== 'semana') 
    : presets.value
)

// Refs for the date picker
const pickerWrap = ref(null)
const rpOpen = ref(false)
const rpKey = ref(0)
const rpRef = ref(null)
const rpValue = ref([
  props.modelValue?.start ? dayjs(props.modelValue.start) : null,
  props.modelValue?.end ? dayjs(props.modelValue.end) : null
])

// Watch for modelValue changes to update the internal rpValue
watch(() => props.modelValue, (newVal) => {
  if (newVal) {
    rpValue.value = [
      newVal.start ? dayjs(newVal.start) : null,
      newVal.end ? dayjs(newVal.end) : null
    ]
  }
}, { deep: true })

// Apply a preset date range
function applyPreset(preset) {
  if (!preset || !preset.range || !Array.isArray(preset.range) || preset.range.length !== 2) {
    logger.error('Invalid preset format', preset)
    return
  }
  
  try {
    const startDate = preset.range[0]
    const endDate = preset.range[1]
    
    // Update the internal value for the date picker
    rpValue.value = [startDate, endDate]
    
    // Emit the update to the parent component
    emit('update:modelValue', { 
      start: startDate.toDate(), 
      end: endDate.toDate(), 
      key: preset.key 
    })
    
    // Close the picker
    rpOpen.value = false
    
    // Notify any other components that might need to close
    nextTick(() => {
      window.dispatchEvent(new CustomEvent('global-popover-open', { 
        detail: 'force-close' 
      }))
    })
  } catch (error) {
    logger.error('Error applying preset:', error)
  }
}

// Check if a preset is currently active
function isPresetActive(preset) {
  if (!preset || !preset.range || !Array.isArray(preset.range) || preset.range.length !== 2) {
    return false
  }
  
  const v = props.modelValue
  if (!v || !v.start || !v.end) return false
  
  try {
    const presetStart = preset.range[0].startOf('day')
    const presetEnd = preset.range[1].endOf('day')
    const currentStart = dayjs(v.start).startOf('day')
    const currentEnd = dayjs(v.end).endOf('day')
    
    return (
      presetStart.isSame(currentStart, 'day') && 
      presetEnd.isSame(currentEnd, 'day')
    )
  } catch (error) {
    logger.error('Error checking preset active state:', error)
    return false
  }
}

// Helper function to check if two dates are the same day
function sameDay(date1, date2) {
  if (!date1 || !date2) return false
  const d1 = dayjs.isDayjs(date1) ? date1 : dayjs(date1)
  const d2 = dayjs.isDayjs(date2) ? date2 : dayjs(date2)
  return d1.isSame(d2, 'day')
}

// Styling functions for the preset buttons
function presetButtonClasses(preset) {
  return isPresetActive(preset) 
    ? 'bg-blue-600 text-white' 
    : 'hover:bg-neutral-100 dark:hover:bg-blue-900 dark:hover:text-white'
}

function presetLabelClasses(preset) {
  return isPresetActive(preset) 
    ? 'text-white font-medium' 
    : 'text-gray-900 dark:text-white'
}

function presetHintClasses(preset) {
  return isPresetActive(preset) 
    ? 'text-white/90 text-opacity-90' 
    : 'text-neutral-500 dark:text-neutral-400'
}

// Handle date range selection from the date picker
// Handle date range selection from the date picker
function onRangeChange(dates, dateStrings) {
  try {
    // Get the selected dates
    const [startDate, endDate] = Array.isArray(dates) ? dates : []
    const [startStr, endStr] = Array.isArray(dateStrings) ? dateStrings : []
    
    // Parse the dates, handling both Day.js objects and string formats
    let start, end
    
    if (startDate && typeof startDate.isValid === 'function' && startDate.isValid()) {
      start = startDate.startOf('day').toDate()
    } else if (startStr) {
      start = dayjs(startStr, 'DD/MM/YYYY').startOf('day').toDate()
    }
    
    if (endDate && typeof endDate.isValid === 'function' && endDate.isValid()) {
      end = endDate.endOf('day').toDate()
    } else if (endStr) {
      end = dayjs(endStr, 'DD/MM/YYYY').endOf('day').toDate()
    }
    
    // Only update if we have both valid dates
    if (start && end) {
      // Update the internal value
      rpValue.value = [dayjs(start), dayjs(end)]
      
      // Emit the update to the parent component
      emit('update:modelValue', { 
        start, 
        end, 
        key: 'custom' 
      })
      
      // Close the picker after a short delay to allow the UI to update
      setTimeout(() => {
        rpOpen.value = false
        
        // Force close any open popovers or dropdowns
        try {
          // Blur any active input elements
          const activeElement = document.activeElement
          if (activeElement && activeElement.blur) {
            activeElement.blur()
          }
          
          // Dispatch escape key to close any open dropdowns
          window.dispatchEvent(new KeyboardEvent('keydown', { 
            key: 'Escape',
            keyCode: 27,
            which: 27,
            code: 'Escape',
            bubbles: true
          }))
          
          // Notify other components to close
          window.dispatchEvent(new CustomEvent('global-popover-open', { 
            detail: 'force-close' 
          }))
          
          // Increment the key to force re-render if needed
          rpKey.value += 1
          
          // Blur any date picker inputs
          nextTick(() => {
            try {
              const inputs = rpRef.value?.$el?.querySelectorAll('.ant-picker-input input') || []
              inputs.forEach((el) => el.blur())
            } catch (error) {
              logger.error('Error blurring inputs:', error)
            }
          })
        } catch (error) {
          logger.error('Error cleaning up after date selection:', error)
        }
      }, 100)
    }
  } catch (error) {
    logger.error('Error in onRangeChange:', error)
  }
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
  const match = presets.value.find(p => sameDay(v.start, p.range[0]) && sameDay(v.end, p.range[1]))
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
