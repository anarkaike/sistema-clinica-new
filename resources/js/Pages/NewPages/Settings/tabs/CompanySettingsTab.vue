<template>
  <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
    <Card :title="t('settings.clinicInfo')" class="!w-full">
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label class="text-xs text-neutral-500">{{ t('settings.unitName') }}</label>
          <input v-model="unitName" class="mt-1 w-full h-9 rounded-md border border-neutral-300 px-3 text-sm" />
        </div>
        <div>
          <label class="text-xs text-neutral-500">{{ t('settings.contactEmail') }}</label>
          <input v-model="unitEmail" class="mt-1 w-full h-9 rounded-md border border-neutral-300 px-3 text-sm" />
        </div>
        <div>
          <label class="text-xs text-neutral-500">{{ t('settings.phone') }}</label>
          <input v-model="unitPhone" class="mt-1 w-full h-9 rounded-md border border-neutral-300 px-3 text-sm" />
        </div>
        <div>
          <label class="text-xs text-neutral-500">{{ t('settings.timezone') }}</label>
          <select v-model="unitTimezone" class="mt-1 w-full h-9 rounded-md border border-neutral-300 px-3 text-sm"><option>{{ t('settings.timezones.sao_paulo_utc3') }}</option></select>
        </div>
        <div class="md:col-span-2">
          <label class="text-xs text-neutral-500">{{ t('settings.address') }}</label>
          <textarea v-model="unitAddress" class="mt-1 w-full h-24 rounded-md border border-neutral-300 px-3 text-sm"></textarea>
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
                    title="Editar"
                  >
                    <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"></path>
                    </svg>
                  </button>
                  <div class="relative">
                    <button
                      @click="confirmDelete(d, index)"
                      class="text-red-600 hover:text-red-800"
                      title="Excluir"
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
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const props = defineProps({
  businessUnit: { type: Object, default: () => null }
})

const unitName = ref(props.businessUnit?.name || '')
const unitEmail = ref(props.businessUnit?.email || '')
const unitPhone = ref('')
const unitTimezone = ref(props.businessUnit?.timezone || '')
const unitAddress = ref('')
const days = ['segunda','terça','quarta','quinta','sexta','sabado','domingo']
const closed = ref({})
const opened = ref({})
const workSchedules = ref({})
const editingSchedule = ref({})
const editingIndex = ref({})
const timePickerRefs = ref({})
const editingMode = ref({}) // Novo estado para controlar modo de edição por período
const deleteConfirm = ref({}) // Estado para controlar popover de confirmação de exclusão

watch(() => props.businessUnit, (bu) => {
  unitName.value = bu?.name || ''
  unitEmail.value = bu?.email || ''
  unitTimezone.value = bu?.timezone || ''
}, { immediate: true, deep: true })

// Inicializar dados reativos
days.forEach(day => {
  opened.value[day] = false
  workSchedules.value[day] = []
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
</script>
