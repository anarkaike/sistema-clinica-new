<template>
  <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
    <Card :title="t('settings.clinicInfo')" class="!w-full">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <FormField
            id="unitName"
            :label="t('settings.unitName')"
            type="text"
            icon-left="Building2"
            v-model:value="unitName"
          />
        </div>
        <div>
          <FormField
            id="unitEmail"
            :label="t('settings.contactEmail')"
            type="text"
            icon-left="Mail"
            v-model:value="unitEmail"
          />
        </div>
        <div>
          <FormField
            id="unitPhone"
            :label="t('settings.phone')"
            type="text"
            icon-left="Phone"
            v-model:value="unitPhone"
            maxlength="19"
            :only-numbers="true"
          />
        </div>
        <div>
          <FormField
            id="unitTimezone"
            :label="t('settings.timezone')"
            type="select"
            icon-left="Clock"
            v-model:value="unitTimezone"
            :options="[{ label: t('settings.timezones.sao_paulo_utc3'), value: 'America/Sao_Paulo' }]"
          />
        </div>
        <div class="md:col-span-2">
          <FormField
            id="unitAddress"
            :label="t('settings.address')"
            type="textarea"
            icon-left="MapPin"
            v-model:value="unitAddress"
            :rows="3"
          />
        </div>
        <div class="md:col-span-2 text-right">
            <CreateUpdateButton :loading="props.saving" :disabled="props.saving" @click="emit('save')" />
        </div>
      </div>
    </Card>
    <Card :title="t('settings.openingHours')" class="!w-full">
      <div class="flex items-center gap-2 mb-2">
        <button class="h-8 px-3 rounded-md bg-neutral-100 text-sm">{{ t('settings.repeatHours') }}</button>
      </div>
      <div class="grid grid-cols-1 gap-2">
        <div v-for="d in days" :key="d" class="rounded-md border border-neutral-200 p-3 flex items-center gap-5">
          <div class="text-sm capitalize flex items-center gap-3 p-2">
            <ToggleSwitch size="small" v-model="opened[d]" />
            {{ t(`settings.days.${d}`) }}
          </div>
          <div v-if="opened[d]">
            <div class="flex flex-wrap gap-2 items-center">
              <!-- Badges de horários existentes -->
              <span
                v-for="(schedule, index) in workSchedules[d] || []"
                :key="index"
                class="inline-flex items-center gap-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-md relative"
              >
                <!-- Modo de visualização -->
                <template v-if="!editingMode[d]?.[index]">
                  {{ schedule.start }} - {{ schedule.end }}
                  <button
                    @click="enterEditMode(d, index)"
                    class="text-blue-600 hover:text-blue-800"
                    :title="t('common.edit')"
                  >
                    <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                    </svg>
                  </button>
                  <div class="relative">
                    <button
                      @click="replicateSchedule(d, schedule)"
                      class="text-purple-600 hover:text-purple-800"
                      :title="t('settings.replicateSchedule') || 'Replicar para todos os dias'"
                    >
                      <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2M8 7H6a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2v-2"></path>
                      </svg>
                    </button>
                    <button
                      @click="confirmDelete(d, index)"
                      class="text-red-600 hover:text-red-800"
                      :title="t('common.delete')"
                    >
                      <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path>
                      </svg>
                    </button>

                    <!-- Popover de confirmação de exclusão posicionado acima -->
                    <div v-if="deleteConfirm[d]?.[index]" class="absolute z-50 bottom-full left-1/2 transform -translate-x-1/2 mb-2">
                      <GlobalButton
                        :confirm="true"
                        :confirm-text="`Tem certeza que deseja excluir o período ${workSchedules.value[d][index].start} - ${workSchedules.value[d][index].end}?`"
                        @confirm="executeDelete(d, index)"
                        @click="cancelDelete(d, index)"
                        class="shadow-lg border border-gray-200"
                      />
                    </div>
                  </div>
                </template>

                <!-- Modo de edição -->
                <template v-else>
                  <TimeRangePickerButton
                    :start="editingSchedule[d]?.start || ''"
                    :end="editingSchedule[d]?.end || ''"
                    @update:start="updateScheduleStart(d, $event)"
                    @update:end="updateScheduleEnd(d, $event)"
                    @apply="saveEditedSchedule(d, index)"
                    @clear="exitEditMode(d, index)"
                    :popover="true"
                    :sticky-popover="true"
                    ref="timePickerRefs"
                    :data-day="d"
                  />
                </template>
              </span>

              <!-- Componente global para adicionar novo período (apenas se não houver períodos em edição) -->
              <TimeRangePickerButton
                v-if="!hasEditingPeriod(d)"
                :start="editingSchedule[d]?.start || ''"
                :end="editingSchedule[d]?.end || ''"
                @update:start="updateScheduleStart(d, $event)"
                @update:end="updateScheduleEnd(d, $event)"
                @apply="saveSchedule(d)"
                @clear="clearEditingSchedule(d)"
                :popover="true"
                :sticky-popover="true"
                ref="timePickerRefs"
                :data-day="d"
              />
            </div>
          </div>
        </div>
      </div>
    </Card>
  </div>
</template>

<script setup>
import { ref, watch, nextTick } from 'vue'
import Card from '@components/ui/Card.vue'
import ToggleSwitch from '@components/ui/ToggleSwitch.vue'
import TimeField from '@components/ui/TimeField.vue'
import TimeRangePickerButton from '@components/ui/buttons/TimeRangePickerButton.vue'
import CreateUpdateButton from '@/components/ui/buttons/CreateUpdateButton.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import FormField from '@components/forms/FormField.vue'
import { useI18n } from 'vue-i18n'
import * as notifyI18n from '@components/ui/notify-i18n'
import { putJSON } from '@/services/http'
const { t } = useI18n()
import { autoModules } from '@/modules/auto/entities'

const props = defineProps({
  businessUnit: { type: Object, default: () => null },
  loading: { type: Boolean, default: false },
  saving: { type: Boolean, default: false },
})

const emit = defineEmits(['save'])

const unitName = ref(props.businessUnit?.name || '')
const unitEmail = ref(props.businessUnit?.email || '')
const unitPhone = ref(props.businessUnit?.phone || '')
const unitTimezone = ref(props.businessUnit?.timezone || '')
const unitAddress = ref(props.businessUnit?.address || '')
const unitCurrency = ref(props.businessUnit?.currency || 'BRL')
const days = ['segunda','terça','quarta','quinta','sexta','sabado','domingo']

// Phone Mask
function maskPhone(value) {
  if (!value) return ''
  let numbers = value.replace(/\D/g, '')
  
  // Adiciona 55 se for número local (10 ou 11 dígitos) e não começar com 55
  if ((numbers.length === 10 || numbers.length === 11) && !numbers.startsWith('55')) {
    numbers = '55' + numbers
  }
  
  // Limita a 13 dígitos (55 + 2 DDD + 9 dígitos)
  if (numbers.length > 13) numbers = numbers.slice(0, 13)

  let formatted = ''
  
  if (numbers.length > 0) {
    formatted += '+' + numbers.substring(0, 2)
  }
  
  if (numbers.length > 2) {
    formatted += ' (' + numbers.substring(2, 4)
  }
  
  if (numbers.length > 4) {
    formatted += ') '
    
    if (numbers.length < 12) {
        formatted += numbers.substring(4)
    } else if (numbers.length === 12) { // Fixo: +55 (34) 3232-2020
        formatted += numbers.substring(4, 8) + '-' + numbers.substring(8, 12)
    } else { // Celular: +55 (34) 97687-1674
        formatted += numbers.substring(4, 9) + '-' + numbers.substring(9, 13)
    }
  }
  
  return formatted
}

watch(unitPhone, (newVal) => {
  const masked = maskPhone(newVal)
  if (masked !== newVal) {
    unitPhone.value = masked
  }
})
const closed = ref({})
const opened = ref({})
const workSchedules = ref({})
const editingSchedule = ref({})
const editingIndex = ref({})
const timePickerRefs = ref({})
const editingMode = ref({}) // Novo estado para controlar modo de edição por período
const deleteConfirm = ref({}) // Estado para controlar popover de confirmação de exclusão

// Map frontend days to backend day_of_week
const dayMap = {
  'domingo': 0,
  'segunda': 1,
  'terça': 2,
  'quarta': 3,
  'quinta': 4,
  'sexta': 5,
  'sabado': 6
}

// Inverse map for loading
const dayMapInverse = {
  0: 'domingo',
  1: 'segunda',
  2: 'terça',
  3: 'quarta',
  4: 'quinta',
  5: 'sexta',
  6: 'sabado'
}


watch(() => props.businessUnit, (bu) => {
  unitName.value = bu?.name || ''
  unitEmail.value = bu?.email || ''
  unitPhone.value = bu?.phone || ''
  unitTimezone.value = bu?.timezone || ''
  unitAddress.value = bu?.address || ''
  unitCurrency.value = bu?.currency || 'BRL'

  // Clear existing
  days.forEach(day => {
    opened.value[day] = false
    workSchedules.value[day] = []
  })

  if (bu?.hours && Array.isArray(bu.hours)) {
    bu.hours.forEach(h => {
        const dayName = dayMapInverse[h.day_of_week]
        if (dayName) {
            if (!h.is_closed && h.opening_time && h.closing_time) {
                opened.value[dayName] = true
                const start = h.opening_time.substring(0, 5)
                const end = h.closing_time.substring(0, 5)
                workSchedules.value[dayName].push({ start, end })
            }
        }
    })
  }
}, { immediate: true, deep: true })

// Inicializar dados reativos
days.forEach(day => {
  if (!workSchedules.value[day]) {
    opened.value[day] = false
    workSchedules.value[day] = []
  }
  editingSchedule.value[day] = { start: '', end: '' }
  editingIndex.value[day] = null
  editingMode.value[day] = {} // Objeto para controlar modo de edição por período
  deleteConfirm.value[day] = {} // Objeto para controlar popover de confirmação de exclusão
})

// Funções para gerenciar horários
const enterEditMode = (day, index) => {
  const schedule = workSchedules.value[day][index]
  editingSchedule.value[day] = { ...schedule }
  editingIndex.value[day] = index
  editingMode.value[day][index] = true

  // Abrir o popover programaticamente após o próximo tick
  nextTick(() => {
    const ref = timePickerRefs.value[day]
    if (ref && ref.$el && ref.$el.querySelector) {
      // Tentar encontrar o botão dentro do componente e clicar para abrir o popover
      const button = ref.$el.querySelector('button')
      if (button) {
        button.click()
      }
    }
  })
}

const exitEditMode = (day, index) => {
  editingMode.value[day][index] = false
  editingSchedule.value[day] = { start: '', end: '' }
  editingIndex.value[day] = null
}

const saveEditedSchedule = (day, index) => {
  const schedule = editingSchedule.value[day]
  if (schedule.start && schedule.end) {
    workSchedules.value[day][index] = { ...schedule }
    exitEditMode(day, index)
  }
}

const hasEditingPeriod = (day) => {
  const dayEditingMode = editingMode.value[day]
  return dayEditingMode && Object.values(dayEditingMode).some(mode => mode === true)
}

const confirmDelete = (day, index) => {
  // Mostrar popover de confirmação de exclusão
  deleteConfirm.value[day][index] = true
}

const executeDelete = (day, index) => {
  // Executar exclusão após confirmação
  removeSchedule(day, index)
  deleteConfirm.value[day][index] = false
}

const cancelDelete = (day, index) => {
  // Cancelar exclusão
  deleteConfirm.value[day][index] = false
}

const updateScheduleStart = (day, start) => {
  editingSchedule.value[day].start = start
}

const updateScheduleEnd = (day, end) => {
  editingSchedule.value[day].end = end
}

const saveSchedule = (day) => {
  const schedule = editingSchedule.value[day]
  if (schedule.start && schedule.end) {
    if (editingIndex.value[day] !== null) {
      // Editando horário existente
      workSchedules.value[day][editingIndex.value[day]] = { ...schedule }
    } else {
      // Adicionando novo horário
      if (!workSchedules.value[day]) {
        workSchedules.value[day] = []
      }
      workSchedules.value[day].push({ ...schedule })
    }
    // Limpar dados completamente para o botão voltar ao estado inicial
    nextTick(() => {
      clearEditingSchedule(day)
    })
  }
}

const clearEditingSchedule = (day) => {
  // Forçar limpeza completa para o botão voltar ao estado "Adicionar Horários"
  editingSchedule.value[day] = { start: '', end: '' }
  editingIndex.value[day] = null

  // Forçar reatividade do Vue
  const temp = editingSchedule.value[day]
  editingSchedule.value[day] = { start: '', end: '' }
  editingSchedule.value[day] = temp
  editingSchedule.value[day] = { start: '', end: '' }
}

const removeSchedule = (day, index) => {
  if (workSchedules.value[day]) {
    workSchedules.value[day].splice(index, 1)
  }
}

const replicateSchedule = (sourceDay, schedule) => {
  let count = 0
  days.forEach(targetDay => {
    if (targetDay === sourceDay) return

    // Ensure day is open
    opened.value[targetDay] = true
    
    // Initialize array if needed
    if (!workSchedules.value[targetDay]) {
      workSchedules.value[targetDay] = []
    }

    // Check for duplicate
    const exists = workSchedules.value[targetDay].some(s => 
      s.start === schedule.start && s.end === schedule.end
    )

    if (!exists) {
      workSchedules.value[targetDay].push({ ...schedule })
      count++
    }
  })
  
  if (count > 0) {
      notifyI18n.successRaw('Horário replicado para todos os dias')
  }
}



const saveAll = async () => {
    const hours = []
    days.forEach(day => {
        const dayIdx = dayMap[day]
        if (opened.value[day] && workSchedules.value[day].length > 0) {
            workSchedules.value[day].forEach(sch => {
                hours.push({
                    day_of_week: dayIdx,
                    opening_time: sch.start,
                    closing_time: sch.end,
                    is_closed: false
                })
            })
        } else {
             hours.push({
                day_of_week: dayIdx,
                opening_time: null,
                closing_time: null,
                is_closed: true
             })
        }
    })

    const payload = {
        name: unitName.value,
        email: unitEmail.value,
        timezone: unitTimezone.value,
        phone: unitPhone.value,
        address: unitAddress.value,
        currency: unitCurrency.value,
        hours: hours
    }
    
    try {
        if (props.businessUnit?.id || props.businessUnit?.business_unit_id) {
            const id = props.businessUnit.id || props.businessUnit.business_unit_id
            await autoModules.business_units.api.update(id, payload)
        }
    } catch (e) {
        console.error('Failed to save business unit settings', e)
        throw e
    }
}

defineExpose({ saveAll })
</script>
