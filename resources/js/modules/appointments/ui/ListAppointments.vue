<template>
  <div>
    <ListCard :items="items" key-field="id" v-model:expandedMap="expanded">
      <template #item="{ item: a }">
        <ListEntityItem
          :title="formatTitle(a)"
          :subtitle="formatSubtitle(a)"
          :initials="getInitials(a)"
          @click="onEdit(a.id)"
        />
      </template>
    </ListCard>
  </div>
</template>

<script setup>
import ListCard from '@components/lists/ListCard.vue'
import ListEntityItem from '@components/lists/ListEntityItem.vue'
import { ref, computed, watch } from 'vue'
import { useListAppointments } from '../data/queries'
import { useAppointmentsCatalog } from '../catalog/appointments.store'
import { storeToRefs } from 'pinia'
import { pinia } from '@/stores'
import { useFilteredPagedList } from '@common/lists/useFilteredPagedList'
import { appointmentMatches, scopeByBusiness } from '../utils/filter'
import { router } from '@inertiajs/vue3'

const props = defineProps({
  businessId: { type: Number, required: true },
  search: { type: String, default: '' },
  searchLive: { type: String, default: '' },
  page: { type: Number, default: 1 },
  per_page: { type: Number, default: 10 },
  filters: { type: Object, default: () => ({}) }
})

const expanded = ref({})

function formatTitle(a) {
  if (!a.start_time) {
    return 'Agendamento'
  }
  const date = new Date(a.start_time)
  return date.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

function formatSubtitle(a) {
  const parts = []
  if (a.start_time && a.end_time) {
    const start = new Date(a.start_time)
    const end = new Date(a.end_time)
    parts.push(`${start.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })} - ${end.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })}`)
  }
  if (a.notes_public) {
    parts.push(String(a.notes_public))
  }
  return parts.join(' • ') || 'Sem observações'
}

function getInitials(a) {
  if (a.start_time) {
    const date = new Date(a.start_time)
    return String(date.getHours()).padStart(2, '0') + String(date.getMinutes()).padStart(2, '0')
  }
  return 'AG'
}

const params = computed(() => ({ search: props.search, page: props.page, per_page: props.per_page, filters: props.filters }))
const query = useListAppointments(props.businessId, params)
const store = useAppointmentsCatalog(pinia)
const { records } = storeToRefs(store)
const { items } = useFilteredPagedList(records, {
  businessIdRef: computed(() => props.businessId),
  searchRef: computed(() => props.searchLive),
  pageRef: computed(() => props.page),
  perPageRef: computed(() => props.per_page),
  matchFn: appointmentMatches,
  scopeFn: (arr, bid) => scopeByBusiness(arr, bid)
})

watch([() => props.businessId, params], () => { try { query.refetch?.() } catch {} }, { immediate: true })

function onEdit(id) {
  router.visit(`/appointments/${id}/edit`)
}
</script>

