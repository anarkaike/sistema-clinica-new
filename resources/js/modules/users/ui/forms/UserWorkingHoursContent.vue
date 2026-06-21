<template>
  <div class="working-hours-manager space-y-4">
    <div class="flex items-center justify-between mb-4">
      <span class="text-sm font-medium text-gray-700 dark:text-gray-300">
        {{ $t('users.workingHours.enableLabel', 'Habilitar Horários de Trabalho') }}
      </span>
      <FieldInput v-model:value="enabled" type="switch" />
    </div>

    <div v-show="!enabled" class="text-sm text-gray-500 dark:text-gray-400 italic p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg border border-gray-200 dark:border-gray-700">
      {{ $t('users.workingHours.disabledMessage', 'Os horários de trabalho estão desabilitados. Ative o toggle acima para configurar.') }}
    </div>

    <div v-show="enabled" class="space-y-2">
      <div
        v-for="day in daysOfWeek"
        :key="day.value"
        class="px-2 py-1 border border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800/30 flex items-center"
      >
        <!-- Primeira linha: Switch + Nome do dia (Label no topo via props) -->
        <FieldInput
          v-model:value="day.active"
          type="switch"
          :label="day.label"
          label-position="top"
          size="small"
          class="mr-5"
          @change="toggleDay(day)"
        />

        <!-- Intervalos ou texto de folga -->
        <div v-if="day.active" class="inline-flex items-center gap-0 flex-wrap max-w-[calc(100%-120px)]">
          <div
            v-for="(interval, index) in day.intervals"
            :key="index"
            class="inline-flex items-center gap-1 mr-2"
            :data-cy-schedule-id="interval.id"
          >
            <FieldInput
              v-model:value="(interval.start as any)"
              type="time"
              format="HH:mm"
              :placeholder="$t('common.startTime', 'Início')"
              class="time-picker-half"
              :minute-step="15"
              size="small"
            />
            <span class="text-gray-400">-</span>
            <FieldInput
              v-model:value="(interval.end as any)"
              type="time"
              format="HH:mm"
              :placeholder="$t('common.endTime', 'Fim')"
              class="time-picker-half"
              :minute-step="15"
              size="small"
            />
            
            <GlobalButton
              v-if="day.intervals.length > 1"
              onlyicon
              icon="Trash2"
              color="red"
              appearance="ghost"
              size="xs"
              class="-mt-1"
              :tooltip="$t('common.remove', 'Remover')"
              @click="removeInterval(day, index)"
            />

            <GlobalButton
              v-if="index === day.intervals.length - 1"
              onlyicon
              icon="Plus"
              color="green"
              appearance="ghost"
              size="xs"
              class="-mt-1"
              :tooltip="$t('users.workingHours.addInterval', 'Adicionar intervalo')"
              @click="addInterval(day)"
            />
          </div>
        </div>

        <div v-else class="text-sm text-gray-400 italic ml-4">
          {{ $t('users.workingHours.dayOff', 'Dia de folga') }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, watch, computed, onMounted, nextTick } from 'vue'
import FieldInput from '@/components/forms/FieldInput.vue'
import GlobalButton from '@/components/ui/buttons/GlobalButton.vue'
import dayjs, { Dayjs } from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'
import { useI18n } from 'vue-i18n'
import type { WorkSchedule } from '../../data/useWorkSchedules'
import { useWorkSchedulesQuery } from '../../data/useWorkSchedules'

dayjs.extend(customParseFormat)

const { t } = useI18n()

interface TimeInterval {
  id?: number // ID para persistência (user_work_schedule_id)
  start: Dayjs | null
  end: Dayjs | null
}

interface DaySchedule {
  value: number
  label: string
  active: boolean
  intervals: TimeInterval[]
}

const props = defineProps({
  modelValue: { type: Object, default: () => ({}) }
})

const emit = defineEmits<{
  'update:modelValue': [value: any]
}>()

const enabled = ref(true)
const initialized = ref(false)

const userId = computed(() => {
  const id = Number(props.modelValue?.id ?? 0)
  return isNaN(id) ? 0 : id
})




// ... (rest of the state)

const getDefaultDays = (): DaySchedule[] => [
  { value: 1, label: t('common.days.monday', 'Segunda'), active: true, intervals: [
    { start: dayjs('09:00', 'HH:mm'), end: dayjs('12:00', 'HH:mm') },
    { start: dayjs('13:00', 'HH:mm'), end: dayjs('18:00', 'HH:mm') }
  ] },
  { value: 2, label: t('common.days.tuesday', 'Terça'), active: true, intervals: [
    { start: dayjs('09:00', 'HH:mm'), end: dayjs('12:00', 'HH:mm') },
    { start: dayjs('13:00', 'HH:mm'), end: dayjs('18:00', 'HH:mm') }
  ] },
  { value: 3, label: t('common.days.wednesday', 'Quarta'), active: true, intervals: [
    { start: dayjs('09:00', 'HH:mm'), end: dayjs('12:00', 'HH:mm') },
    { start: dayjs('13:00', 'HH:mm'), end: dayjs('18:00', 'HH:mm') }
  ] },
  { value: 4, label: t('common.days.thursday', 'Quinta'), active: true, intervals: [
    { start: dayjs('09:00', 'HH:mm'), end: dayjs('12:00', 'HH:mm') },
    { start: dayjs('13:00', 'HH:mm'), end: dayjs('18:00', 'HH:mm') }
  ] },
  { value: 5, label: t('common.days.friday', 'Sexta'), active: true, intervals: [
    { start: dayjs('09:00', 'HH:mm'), end: dayjs('12:00', 'HH:mm') },
    { start: dayjs('13:00', 'HH:mm'), end: dayjs('18:00', 'HH:mm') }
  ] },
  { value: 6, label: t('common.days.saturday', 'Sábado'), active: false, intervals: [] },
  { value: 7, label: t('common.days.sunday', 'Domingo'), active: false, intervals: [] }
]

const daysOfWeek = ref<DaySchedule[]>(getDefaultDays())

const toggleDay = (day: DaySchedule) => {
  if (day.active && day.intervals.length === 0) {
    day.intervals.push({ start: dayjs('09:00', 'HH:mm'), end: dayjs('18:00', 'HH:mm') })
  } else if (!day.active) {
    day.intervals = []
  }
}

const addInterval = (day: DaySchedule) => {
  const lastInterval = day.intervals[day.intervals.length - 1]
  if (lastInterval && lastInterval.end) {
    const newStart = lastInterval.end.add(1, 'hour')
    const newEnd = newStart.add(1, 'hour')
    day.intervals.push({ start: newStart, end: newEnd })
  } else {
    day.intervals.push({ start: null, end: null })
  }
}

const removeInterval = (day: DaySchedule, index: number) => {
  day.intervals.splice(index, 1)
}

const isInternalUpdate = ref(false)

watch(enabled, (val) => {
  if (isInternalUpdate.value) return
  
  if (val) {
    const hasActive = daysOfWeek.value.some(d => d.active && d.intervals.length > 0)
    if (!hasActive) {
      daysOfWeek.value = getDefaultDays()
    }
  }
})

const parseTime = (value: any) => {
  if (!value) return null
  if (dayjs.isDayjs(value)) return value
  if (typeof value === 'string') {
    const parsed = dayjs(value, ['HH:mm', 'HH:mm:ss'], true)
    if (parsed.isValid()) return parsed
    const fallback = dayjs(value)
    return fallback.isValid() ? fallback : null
  }
  return null
}

const formatTime = (value: any) => {
  const parsed = parseTime(value)
  return parsed?.isValid() ? parsed.format('HH:mm') : null
}

const toApiFormat = computed(() => {
  if (!enabled.value) return []

  const schedules: WorkSchedule[] = []
  let periodCounter = 1

  for (const day of daysOfWeek.value) {
    if (!day.active) continue

    for (const interval of day.intervals) {
      const start = formatTime(interval.start)
      const end = formatTime(interval.end)
      if (start && end) {
        // Convert Sunday (7) to Backend format (0) if needed
        // Frontend: 1=Mon, ..., 7=Sun
        // Backend: 0=Sun, 1=Mon, ..., 6=Sat
        const backendDayOfWeek = day.value === 7 ? 0 : day.value

        const schedule: WorkSchedule = {
          user_id: userId.value,
          day_of_week: backendDayOfWeek,
          period_type: `period_${periodCounter++}`,
          start_time: start,
          end_time: end
        }
        
        // Preserva o ID se existir para evitar recriação desnecessária
        if (interval.id) {
            schedule.user_work_schedule_id = interval.id
        }

        schedules.push(schedule)
      }
    }
  }

  return schedules
})

// Converter dados da API para formato interno
const loadFromApi = (schedules: WorkSchedule[], markInitialized = false) => {
  // console.log('UserWorkingHoursContent: loadFromApi called', JSON.parse(JSON.stringify(schedules)))
  if (!schedules) return
  isInternalUpdate.value = true

  daysOfWeek.value.forEach(day => {
    day.active = false
    day.intervals = []
  })

  if (schedules.length === 0) {
    enabled.value = false
    nextTick(() => { 
      isInternalUpdate.value = false
      if (markInitialized) {
        initialized.value = true
      }
    })
    return
  }

  enabled.value = true

  // Agrupar por dia da semana
  const byDay = new Map<number, TimeInterval[]>()
  
  schedules.forEach(schedule => {
    let dayOfWeek = Number(schedule.day_of_week) // Ensure number
    
    // Convert Backend Sunday (0) to Frontend Sunday (7)
    if (dayOfWeek === 0) {
      dayOfWeek = 7
    }

    if (!byDay.has(dayOfWeek)) {
      byDay.set(dayOfWeek, [])
    }

    const start = parseTime(schedule.start_time)
    const end = parseTime(schedule.end_time)

    byDay.get(dayOfWeek)!.push({
      id: schedule.user_work_schedule_id, // Captura o ID vindo da API
      start: start?.isValid() ? start : null,
      end: end?.isValid() ? end : null
    })
  })

  // Aplicar aos dias
  byDay.forEach((intervals, dayOfWeek) => {
    const day = daysOfWeek.value.find(d => d.value === Number(dayOfWeek))
    if (day) {
      day.active = true
      day.intervals = intervals
    }
  })
  
  nextTick(() => {
    isInternalUpdate.value = false
    if (markInitialized) {
      initialized.value = true
    }
  })
}

onMounted(() => {
  const schedules = props.modelValue?.work_schedules || []
  loadFromApi(schedules, true)
})

watch(() => props.modelValue?.work_schedules, (newSchedules) => {
  if (isInternalUpdate.value) return
  
  // Check if data is actually different to avoid unnecessary re-renders
  // This helps when parent component re-renders but data is the same
  const current = JSON.stringify(toApiFormat.value)
  const incoming = JSON.stringify(newSchedules || [])
  
  if (current !== incoming) {
    loadFromApi(newSchedules || [])
  }
}, { deep: true })

// Emitir mudanças para o parent
watch(toApiFormat, (newSchedules) => {
  if (isInternalUpdate.value) return

  isInternalUpdate.value = true
  
  // Create a copy of the user object and update work_schedules
  const updatedUser = { 
    ...props.modelValue, 
    work_schedules: newSchedules 
  }
  
  emit('update:modelValue', updatedUser)
  
  // Reset flag after microtask to allow subsequent prop updates if they are external
  nextTick(() => {
    isInternalUpdate.value = false
  })
}, { deep: true })

watch(() => props.modelValue, (newUser) => {
  if (isInternalUpdate.value) return
  if (initialized.value) return
  if (userId.value > 0) return

  const schedules = newUser?.work_schedules || []
  if (!Array.isArray(schedules)) return
  if (!userId.value) return

  const filtered = schedules.filter((schedule: any) => {
    const scheduleUserId = Number(schedule?.user_id ?? userId.value)
    return scheduleUserId === userId.value
  })

  if (filtered.length > 0) {
    loadFromApi(filtered)
  }
}, { deep: true })



const { data: schedulesData } = useWorkSchedulesQuery(userId)

watch([userId, schedulesData], ([id, apiSchedules], [oldId]) => {
  if (id !== oldId) {
    initialized.value = false
    if (!id) {
      loadFromApi([], false)
      return
    }
  }

  if (!id) return

  if (initialized.value) return

  if (!Array.isArray(apiSchedules)) return

  const normalizedSchedules = apiSchedules.filter((schedule: any) => {
    const scheduleUserId = Number(schedule?.user_id ?? id)
    return scheduleUserId === id
  })

  loadFromApi(normalizedSchedules as WorkSchedule[], true)
}, { immediate: true })
</script>

<style scoped>
/* Time picker ultra-compacto para HH:mm */
.time-picker-half :deep(.ant-picker) {
  width: 56px !important;
  min-width: 56px !important;
  padding: 0 4px 0 6px !important; /* Padding equilibrado: mais na esquerda para o texto, menos na direita para o ícone */
}

/* Centralizar verticalmente o ícone e colá-lo mais à borda direita */
.time-picker-half :deep(.ant-picker-suffix) {
  margin: 0 !important;
  display: flex !important;
  align-items: center !important;
  margin-right: -2px !important;
}

/* Botão de limpar (X) na mesma posição do relógio */
.time-picker-half :deep(.ant-picker-clear) {
  background: white !important;
  z-index: 2 !important;
  right: 1px !important; /* Movido de 4px para 1px para colar na direita */
  margin-right: 0 !important;
  opacity: 0;
  transition: opacity 0.2s;
  display: flex !important;
  align-items: center !important;
  justify-content: center !important;
}

/* Mostrar X apenas no hover e garantir que o relógio suma por baixo */
.time-picker-half :deep(.ant-picker:hover .ant-picker-clear) {
  opacity: 1;
}

.time-picker-half :deep(.ant-picker-suffix .anticon) {
  font-size: 10px !important; /* Ícone um pouco menor para caber melhor */
}

.time-picker-half :deep(input) {
  text-align: left !important;
  font-size: 10px !important;
  font-weight: 500 !important;
  padding: 0 !important;
  letter-spacing: -0.5px !important; /* Aperta um pouco o texto do horário */
}
</style>
