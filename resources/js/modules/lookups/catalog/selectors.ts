import { computed } from 'vue'
import { storeToRefs } from 'pinia'
import { useLookupsCatalog } from './lookups.store'
import { pinia } from '@/stores'
import type { LookupOption } from '../domain/model'

export function useLookupsSelectors() {
  const store = useLookupsCatalog(pinia)
  const { all, types } = storeToRefs(store)

  // Funções auxiliares para criar seletores por tipo
  function createTypeSelector(type: string, idMode: 'id' | 'value' = 'id') {
    return computed(() => store.optionsByType(type, idMode))
  }

  // Seletores comuns pré-definidos
  const statusOptions = computed(() => store.optionsByType('status'))
  const genderOptions = computed(() => store.optionsByType('gender'))
  const priorityOptions = computed(() => store.optionsByType('priority'))
  const appointmentStatusOptions = computed(() => store.optionsByType('appointment_status'))
  const paymentMethodOptions = computed(() => store.optionsByType('payment_method'))
  const paymentStatusOptions = computed(() => store.optionsByType('payment_status'))

  return {
    all,
    types,
    byType: store.byType,
    byId: store.byId,
    activeByType: store.activeByType,
    optionsByType: store.optionsByType,
    createTypeSelector,
    // Seletores pré-definidos
    statusOptions,
    genderOptions,
    priorityOptions,
    appointmentStatusOptions,
    paymentMethodOptions,
    paymentStatusOptions,
  }
}
