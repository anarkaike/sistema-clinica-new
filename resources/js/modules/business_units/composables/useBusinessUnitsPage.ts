import { computed, ref, onMounted, watch, reactive, nextTick } from 'vue'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { currentBusinessUnit } from '@modules/auth/domain/model'
import { useQuery } from '@tanstack/vue-query'
import { getJSON, putJSON } from '@services/http'
import { useBusinessUnitsCatalog } from '../catalog/business_units.store'
import { storeToRefs } from 'pinia'
import * as notifyI18n from '@components/ui/notify-i18n'

export function useBusinessUnitsPage(businessId: any) {
  const auth = useAuthStore(pinia)

  const initialBusinessUnitId = computed(() => currentBusinessUnit()?.business_unit_id || auth.businessUnit?.business_unit_id || 0)
  const buParams = ref({ page: 1, per_page: 50, search: '' })
  const buQuery = useQuery({
    queryKey: ['business_units', businessId, buParams],
    queryFn: async () => {
      const res = await getJSON('/v1/business-units', { params: { business_id: businessId.value, page: buParams.value.page, limit: buParams.value.per_page, search: buParams.value.search, include: 'businessUnitHours' } })
      const rows = (res?.data || res || []).map((u: any) => ({ id: u?.id ?? u?.business_unit_id, ...u }))
      const meta = res?.meta || {}
      return { rows, meta }
    },
    enabled: computed(() => !!businessId.value)
  })
  const businessUnits = computed(() => buQuery?.data?.value?.rows || [])
  const selectedBusinessUnitId = ref(initialBusinessUnitId.value)
  const selectedBusinessUnit = computed(() => businessUnits.value.find((u: any) => Number(u.id ?? u.business_unit_id) === Number(selectedBusinessUnitId.value)) || auth.businessUnit || null)
  const showBusinessUnitSelector = computed(() => (businessUnits.value?.length || 0) > 1)
  const businessUnitOptions = computed(() => (businessUnits.value || []).map((u: any) => ({ label: u.name || `#${u.id ?? u.business_unit_id}`, value: Number(u.id ?? u.business_unit_id) })))

  // Business Unit Details
  const unitName = ref('')
  const unitEmail = ref('')
  const unitPhone = ref('')
  const unitTimezone = ref('')
  const unitAddress = ref('')
  const unitCurrency = ref('BRL')
  const days = ['segunda','terça','quarta','quinta','sexta','sabado','domingo']

  // Opening Hours
  const opened = reactive({})
  const workSchedules = reactive({})
  const editingMode = reactive({})
  const editingSchedule = reactive({})
  const deleteConfirm = reactive({})

  watch(selectedBusinessUnit, (newVal) => {
    if (newVal) {
      unitName.value = newVal.name || ''
      unitEmail.value = newVal.email || ''
      unitPhone.value = newVal.phone || ''
      unitTimezone.value = newVal.timezone || ''
      unitAddress.value = newVal.address || ''
      unitCurrency.value = newVal.currency || 'BRL'
      initBusinessUnitHours(newVal.businessUnitHours || [])
    }
  }, { immediate: true })

  // Phone Mask
  function maskPhone(value: string) {
    if (!value) return ''
    let numbers = value.replace(/\D/g, '')

    // Adiciona 55 se for número local (10 ou 11 dígitos) e não começar com 55
    if ((numbers.length === 10 || numbers.length === 11) && !numbers.startsWith('55')) {
      numbers = '55' + numbers
    }

    if (numbers.length > 14) {
      numbers = numbers.substring(0, 14)
    }

    if (numbers.length === 0) return ''
    if (numbers.length <= 2) return `+${numbers}`
    if (numbers.length <= 6) return `+${numbers.substring(0, 2)} (${numbers.substring(2)})`
    if (numbers.length <= 10) return `+${numbers.substring(0, 2)} (${numbers.substring(2, 6)}) ${numbers.substring(6)}`
    if (numbers.length <= 11) return `+${numbers.substring(0, 2)} (${numbers.substring(2, 7)}) ${numbers.substring(7)}`
    return `+${numbers.substring(0, 2)} (${numbers.substring(2, 4)}) ${numbers.substring(4, 9)}-${numbers.substring(9, 13)}`
  }

  function formatPhone(event: Event) {
    const input = event.target as HTMLInputElement
    input.value = maskPhone(input.value)
  }

  function parseTime(timeStr: string) {
    const [hours, minutes] = timeStr.split(':').map(Number)
    return { hours, minutes }
  }

  function formatTime(hours: number, minutes: number) {
    return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`
  }

  function getBusinessUnitHours(businessUnitHours: any[]) {
    const hoursByDay = {}
    days.forEach(day => {
      hoursByDay[day] = []
    })

    businessUnitHours.forEach(hour => {
      if (hoursByDay[hour.day_of_week]) {
        hoursByDay[hour.day_of_week].push({
          start: hour.opening_time,
          end: hour.closing_time,
          id: hour.id,
        })
      }
    })
    return hoursByDay
  }

  function initBusinessUnitHours(hours: any[]) {
    const parsedHours = getBusinessUnitHours(hours)
    days.forEach(day => {
      opened[day] = parsedHours[day] && parsedHours[day].length > 0
      workSchedules[day] = parsedHours[day] || []
      editingMode[day] = {}
      editingSchedule[day] = { start: '', end: '' }
      deleteConfirm[day] = {}
    })
  }

  function replicateSchedule(day: string, schedule: any) {
    days.forEach(d => {
      if (d !== day) {
        opened[d] = true
        workSchedules[d] = [...workSchedules[d], { ...schedule, id: undefined }]
      }
    })
    notifyI18n.successT('components.notifications.replicated', 'components.notifications.replicatedDesc')
  }

  function enterEditMode(day: string, index: number) {
    editingMode[day][index] = true
    editingSchedule[day] = { ...workSchedules[day][index] }
  }

  function exitEditMode(day: string, index: number) {
    editingMode[day][index] = false
    editingSchedule[day] = { start: '', end: '' }
  }

  function updateScheduleStart(day: string, value: string) {
    editingSchedule[day].start = value
  }

  function updateScheduleEnd(day: string, value: string) {
    editingSchedule[day].end = value
  }

  function saveEditedSchedule(day: string, index: number) {
    const newSchedule = { ...editingSchedule[day] }
    if (newSchedule.start && newSchedule.end) {
      workSchedules[day][index] = newSchedule
      exitEditMode(day, index)
    } else {
      notifyI18n.errorT('components.notifications.invalidTimeRange', 'components.notifications.invalidTimeRangeDesc')
    }
  }

  function confirmDelete(day: string, index: number) {
    deleteConfirm[day][index] = true
  }

  function cancelDelete(day: string, index: number) {
    deleteConfirm[day][index] = false
  }

  function executeDelete(day: string, index: number) {
    workSchedules[day].splice(index, 1)
    delete deleteConfirm[day][index]
    if (workSchedules[day].length === 0) {
      opened[day] = false
    }
    notifyI18n.successT('components.notifications.deleted', 'components.notifications.deletedDesc')
  }

  function hasEditingPeriod(day: string) {
    return Object.values(editingMode[day]).some(val => val === true)
  }

  function saveSchedule(day: string) {
    const newSchedule = { ...editingSchedule[day] }
    if (newSchedule.start && newSchedule.end) {
      workSchedules[day].push(newSchedule)
      clearEditingSchedule(day)
      opened[day] = true
    } else {
      notifyI18n.errorT('components.notifications.invalidTimeRange', 'components.notifications.invalidTimeRangeDesc')
    }
  }

  function clearEditingSchedule(day: string) {
    editingSchedule[day] = { start: '', end: '' }
  }

  async function saveAll() {
    if (!selectedBusinessUnit.value) return

    const payload = {
      name: unitName.value,
      email: unitEmail.value,
      phone: unitPhone.value,
      timezone: unitTimezone.value,
      address: unitAddress.value,
      currency: unitCurrency.value,
      business_unit_hours: days.flatMap(day =>
        opened[day] ? workSchedules[day].map(schedule => ({
          day_of_week: day,
          opening_time: schedule.start,
          closing_time: schedule.end,
          id: schedule.id,
        })) : []
      ),
    }

    try {
      await putJSON(`/v1/business-units/${selectedBusinessUnit.value.id ?? selectedBusinessUnit.value.business_unit_id}`, payload)
      notifyI18n.successT('components.notifications.saved','components.notifications.savedDesc')
      buQuery.refetch()
    } catch (err) {
      const msg = (err?.response?.data?.message) || (err?.message) || ''
      if (msg) {
        notifyI18n.errorRaw(String(msg))
      } else {
        notifyI18n.errorT('components.notifications.serverError','components.notifications.tryLater')
      }
      throw err
    }
  }

  return {
    buParams,
    buQuery,
    businessUnits,
    selectedBusinessUnitId,
    selectedBusinessUnit,
    showBusinessUnitSelector,
    businessUnitOptions,
    unitName,
    unitEmail,
    unitPhone,
    unitTimezone,
    unitAddress,
    unitCurrency,
    days,
    opened,
    workSchedules,
    editingMode,
    editingSchedule,
    deleteConfirm,
    maskPhone,
    formatPhone,
    replicateSchedule,
    enterEditMode,
    exitEditMode,
    updateScheduleStart,
    updateScheduleEnd,
    saveEditedSchedule,
    confirmDelete,
    cancelDelete,
    executeDelete,
    hasEditingPeriod,
    saveSchedule,
    clearEditingSchedule,
    saveAll,
  }
}
