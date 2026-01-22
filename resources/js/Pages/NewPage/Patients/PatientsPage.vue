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
import { patientsKeys, keyToString } from '@modules/patients/data/keys'
import { resyncStalePatients, useRemovePatient } from '@modules/patients/data/queries'
import { useI18n } from 'vue-i18n'
import { patientMatches, scopeByBusiness } from '@modules/patients/utils/filter'
import { useLookupsByType } from '@modules/lookups/data/queries'
import { Modal } from 'ant-design-vue'
import type { FilterCategory } from '@/common/filters/types/FilterCategory'
import type { Patient } from '@modules/patients/domain/model'
import { useEntityPage } from '@common/lists/useEntityPage'

const { t } = useI18n()
const entityIndexPageRef = ref<InstanceType<typeof EntityIndexPage> | null>(null)

const syncing = ref(false)
const auth = useAuthStore(pinia)
const { businessId } = storeToRefs(auth)
const store = usePatientsCatalog(pinia)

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

const {
  search,
  page,
  pageSize,
  filters,
  editingEntity,
  pages,
  lastSyncLabel,
  onSyncNow,
  filterCounts
} = useEntityPage<Patient>({
  store,
  keys: patientsKeys,
  resyncFn: resyncStalePatients,
  matchFn: patientMatches,
  scopeFn: scopeByBusiness,
  filterCategories: patientFilterCategories,
  keyToString,
  businessIdRef: businessId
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
