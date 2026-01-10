<template>
  <EntityIndexPage
    ref="entityIndexPageRef"
    :title="t('patients.title')"
    :subtitle="t('patients.subtitle')"
    :pages="pages"
    :lastSyncLabel="lastSyncLabel"
    :lastSyncText="t('common.lastSync')"
    :syncing="syncing"
    :onSyncNow="onSyncNow"
    :searchPlaceholder="t('patients.searchPlaceholder')"
    v-model:search="search"
    v-model:page="page"
    v-model:pageSize="pageSize"
    v-model:filters="filters"
    v-model:editingEntity="editingEntity"
    :formComponent="PatientFormModal"
    :formModalTitle="t('patients.createTitle')"
    :formModalSubtitle="t('components.modals.quickRegister')"
    :formModalEditTitle="t('patients.editTitle')"
    :formModalEditSubtitle="t('patients.editSubtitle')"
    :createButtonLabel="t('patients.createTitle')"
  >
    <template #header-actions>
      <FiltersButton :categories="patientFilterCategories" v-model:modelValue="filters" :persistInUrl="true" paramPrefix="pf"
        :counts="filterCounts" />
    </template>
    <template #default="{ search, searchLive, page, per_page, filters }">
      <ListPatients
        :businessId="businessId"
        :search="search"
        :searchLive="searchLive"
        :page="page"
        :per_page="per_page"
        :filters="filters"
        @edit-click="handleEditPatient"
        @delete-click="handleDeletePatient"
      />
    </template>
  </EntityIndexPage>
</template>

<script setup lang="ts">
import EntityIndexPage from '@components/pages/EntityIndexPage.vue'
import FiltersButton from '@components/ui/buttons/FiltersButton'
import ListPatients from '@modules/patients/ui/ListPatients.vue'
import PatientFormModal from '@modules/patients/ui/PatientFormModal.vue'
import { ref, computed, watch } from 'vue'
import type { Ref } from 'vue'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { usePatientsCatalog } from '@modules/patients/catalog/patients.store'
import { storeToRefs } from 'pinia'
import { useFilteredPagedList } from '@common/lists/useFilteredPagedList'
import { useEntityIndex } from '@common/lists/useEntityIndex'
import { patientsKeys } from '@modules/patients/data/keys'
import { resyncStalePatients, useRemovePatient } from '@modules/patients/data/queries'
import { useI18n } from 'vue-i18n'
import { patientMatches, scopeByBusiness } from '@modules/patients/utils/filter'
import { useLookupsByType } from '@modules/lookups/data/queries'
import { Modal } from 'ant-design-vue'
import type { FilterCategory } from '@/common/filters/types/FilterCategory'
import type { Patient } from '@modules/patients/domain/model'

const { t } = useI18n()
const search = ref('')
const page = ref(1)
const pageSize = ref(10)
const filters = ref({})
const editingEntity = ref<Patient | null>(null)
const entityIndexPageRef = ref<InstanceType<typeof EntityIndexPage> | null>(null)

const syncing = ref(false)
const auth = useAuthStore(pinia)
const { businessId } = storeToRefs(auth)
const store = usePatientsCatalog(pinia)
const { records } = storeToRefs(store)

const { meta } = useFilteredPagedList(records, {
  businessIdRef: businessId,
  searchRef: search,
  pageRef: page,
  perPageRef: pageSize,
  matchFn: patientMatches as any,
  scopeFn: scopeByBusiness as any,
})

const { pages, lastSyncLabel, onSyncNow } = useEntityIndex(
  businessId,
  store,
  patientsKeys,
  resyncStalePatients,
  { searchRef: search, pageRef: page, pageSizeRef: pageSize, filtersRef: filters }
)

// Filtros
const patientOrigin = useLookupsByType('patient_origin', { idMode: 'value' })
const patientFilterCategories = computed<FilterCategory[]>(() => [
  {
    key: 'origem',
    label: t('patients.filters.origin'),
    icon: 'Tag',
    type: 'options',
    selection: 'single',
    options: patientOrigin.data?.value || [],
    field: 'origin_id',
  },
  {
    key: 'status',
    label: t('patients.filters.status'),
    icon: 'Tag',
    type: 'options',
    selection: 'single',
    options: [
      { value: 'ativo', label: t('patients.status.active') },
      { value: 'inativo', label: t('patients.status.inactive') },
    ],
    field: 'status',
  },
]);

const filterCounts = computed(() => {
  const sumKey = patientsKeys.summary(businessId.value, { search: search.value, filters: filters.value })
  const summary = store.getSummary(sumKey)
  const fromSummary = summary?.counts
  if (fromSummary && typeof fromSummary === 'object') return fromSummary
  const all = Array.from(records.value.values())
  const scoped = scopeByBusiness(all, businessId.value)
  const filtered = search.value ? scoped.filter((p) => patientMatches(p, search.value)) : scoped
  const result: Record<string, Record<string, number>> = {}
  ;(Array.isArray(patientFilterCategories.value) ? patientFilterCategories.value : []).forEach((cat) => {
    if (cat.type !== 'options') return
    const field = cat.field || cat.key
    result[cat.key] = {}
    const opts = Array.isArray(cat.options) ? cat.options : []
    opts.forEach((o) => {
      result[cat.key][o.value] = 0
    })
    filtered.forEach((p: any) => {
      const val = String(p?.[field] || '').toLowerCase()
      const match = opts.find((o) => String(o.value).toLowerCase() === val)
      if (match) {
        result[cat.key][match.value] = (result[cat.key][match.value] || 0) + 1
      }
    })
  })
  return result
})

const removeMutation = useRemovePatient()

const handleEditPatient = (patient: Patient) => {
  editingEntity.value = patient
  entityIndexPageRef.value?.openEditModal(patient)
}

function handleDeletePatient(patient: any) {
  Modal.confirm({
    title: t('patients.deleteConfirmTitle'),
    content: t('patients.deleteConfirmMessage', { name: patient.name || patient.full_name }),
    okText: t('common.delete'),
    okType: 'danger',
    cancelText: t('common.cancel'),
    onOk: async () => {
      try {
        await removeMutation.mutateAsync(patient.id)
        await onSyncNow()
      } catch (err: any) {
        Modal.error({
          title: t('common.error'),
          content: String(err?.message || t('patients.deleteFailed')),
        })
      }
    },
  })
}
</script>
