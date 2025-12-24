<template>
  <ListCard
    :items="items"
    key-field="id"
    v-model:expandedMap="expanded"
    :showEditButton="true"
    :showDeleteButton="true"
    @edit-click="editClick"
    @delete-click="deleteClick"
    @view-click="viewClick"
  >
    <template #item="{ item: p }">
      <ListEntityItem 
        :initials="p.initials || (p.name?.slice(0, 2)?.toUpperCase())" 
        :title="p.name || p.full_name || ''" 
        :subtitle="formatSubtitle(p)" 
      />
    </template>
    <template #item-expanded="{ item: p }">
      <!-- Área expandida com detalhes do paciente -->
      <div class="p-4 space-y-2 text-sm">
        <div v-if="p.email">
          <span class="font-medium">{{ t('patients.fields.email') }}:</span> {{ p.email }}
        </div>
        <div v-if="p.phone">
          <span class="font-medium">{{ t('patients.fields.phone') }}:</span> {{ p.phone }}
        </div>
        <div v-if="p.cpf">
          <span class="font-medium">{{ t('patients.fields.cpf') }}:</span> {{ p.cpf }}
        </div>
        <div v-if="p.emergency_contact_name">
          <span class="font-medium">{{ t('patients.fields.emergencyContactName') }}:</span> {{ p.emergency_contact_name }}
        </div>
        <div v-if="p.emergency_contact_phone">
          <span class="font-medium">{{ t('patients.fields.emergencyContactPhone') }}:</span> {{ p.emergency_contact_phone }}
        </div>
        <div v-if="p.origin">
          <span class="font-medium">{{ t('patients.fields.origin') }}:</span> {{ p.origin }}
        </div>
      </div>
    </template>
  </ListCard>
</template>

<script setup>
import ListCard from '@components/lists/ListCard.vue'
import ListEntityItem from '@components/lists/ListEntityItem.vue'
import { ref, computed, watch } from 'vue'
import { useListPatients } from '../data/queries'
import { usePatientsCatalog } from '../catalog/patients.store'
import { storeToRefs } from 'pinia'
import { pinia } from '@/stores'
import { useFilteredPagedList } from '@common/lists/useFilteredPagedList'
import { normalizeText } from '@utils/text'
import { router } from '@inertiajs/vue3'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const props = defineProps({
  businessId: { type: Number, required: true },
  search: { type: String, default: '' },
  searchLive: { type: String, default: '' },
  page: { type: Number, default: 1 },
  per_page: { type: Number, default: 10 },
  filters: { type: Object, default: () => ({}) },
})

const emit = defineEmits(['edit-click', 'delete-click', 'view-click'])
const expanded = ref({})

const formatSubtitle = (p) => {
  const parts = [p.email, p.phone].filter(Boolean)
  return parts.join(' • ')
}

function normalize(val) {
  return normalizeText(val)
}

function patientMatches(p, term) {
  const t = normalize(term)
  if (!t) return true
  const name = normalize(p?.name || p?.full_name)
  const email = normalize(p?.email)
  const phone = normalize(p?.phone)
  const cpf = normalize(p?.cpf)
  return name.includes(t) || email.includes(t) || phone.includes(t) || cpf.includes(t)
}

function scopeByBusiness(patients, businessId) {
  // Patients são filtrados via user.memberships no backend
  // Aqui apenas retornamos todos os pacientes do catálogo
  return patients
}

const params = computed(() => ({
  search: props.search,
  page: props.page,
  per_page: props.per_page,
  filters: props.filters,
  business_id: props.businessId,
}))

const query = useListPatients(props.businessId, params)
const store = usePatientsCatalog(pinia)
const { records } = storeToRefs(store)

const { items } = useFilteredPagedList(records, {
  businessIdRef: computed(() => props.businessId),
  searchRef: computed(() => props.searchLive),
  pageRef: computed(() => props.page),
  perPageRef: computed(() => props.per_page),
  matchFn: patientMatches,
  scopeFn: scopeByBusiness,
})

const editClick = (p) => {
  router.visit(`/patients/${p.id}/edit`)
}

const deleteClick = (p) => {
  emit('delete-click', p)
}

const viewClick = (p) => {
  emit('view-click', p)
}

watch([() => props.businessId, params], () => {
  try {
    query.refetch?.()
  } catch {}
}, { immediate: true })
</script>
