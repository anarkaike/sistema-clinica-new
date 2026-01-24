<template>
  <EntityIndexPage
    ref="entityIndexPageRef"
    :title="t('appointments.title')"
    :subtitle="t('appointments.subtitle')"
    :pages="pages"
    :lastSyncLabel="lastSyncLabel"
    :lastSyncText="t('common.lastSync')"
    :syncing="syncing"
    :onSyncNow="onSyncNow"
    :searchPlaceholder="t('appointments.searchPlaceholder')"
    v-model:search="search"
    v-model:page="page"
    v-model:pageSize="pageSize"
    v-model:filters="filters"
    v-model:editingEntity="editingEntity"
    :formComponent="AppointmentFormRaw"
    :formModalTitle="t('appointments.createTitle')"
    :formModalSubtitle="t('appointments.createSubtitle')"
    :formModalEditTitle="t('appointments.editTitle')"
    :formModalEditSubtitle="t('appointments.editSubtitle')"
    :createButtonLabel="t('appointments.createTitle')"
  >
    <template #default="{ search, searchLive, page, per_page, filters }">
      <ListAppointments 
        :businessId="businessId" 
        :search="search" 
        :searchLive="searchLive" 
        :page="page" 
        :per_page="per_page" 
        :filters="filters" 
        @edit-click="handleEditAppointment"
      />
    </template>
  </EntityIndexPage>
</template>

<script setup lang="ts">
import EntityIndexPage from '@components/pages/EntityIndexPage.vue'
import ListAppointments from '@modules/appointments/ui/ListAppointments.vue'
import AppointmentForm from '@modules/appointments/ui/forms/AppointmentForm.vue'
import { ref, computed, markRaw } from 'vue'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { useAppointmentsCatalog } from '@modules/appointments/catalog/appointments.store'
import { storeToRefs } from 'pinia'
import { appointmentMatches, scopeByBusiness } from '@modules/appointments/utils/filter'
import { appointmentsKeys, keyToString } from '@modules/appointments/data/keys'
import { resyncStaleAppointments } from '@modules/appointments/data/queries'
import { useI18n } from 'vue-i18n'
import { useEntityPage } from '@common/lists/useEntityPage'

const { t } = useI18n()
const entityIndexPageRef = ref<InstanceType<typeof EntityIndexPage> | null>(null)

const syncing = ref(false)

const auth = useAuthStore(pinia)
const businessId = computed(() => Number(auth?.user?.business_id || 0))
const store = useAppointmentsCatalog(pinia)
const filterCategories = computed(() => [])
const AppointmentFormRaw = markRaw(AppointmentForm)

const {
  search,
  page,
  pageSize,
  filters,
  pages,
  lastSyncLabel,
  onSyncNow,
  editingEntity
} = useEntityPage({
  store,
  keys: appointmentsKeys,
  resyncFn: resyncStaleAppointments,
  matchFn: appointmentMatches,
  scopeFn: (arr, bid) => scopeByBusiness(arr, bid),
  filterCategories,
  keyToString,
  businessIdRef: businessId
})

function handleEditAppointment(appointment: any) {
  editingEntity.value = appointment
  entityIndexPageRef.value?.openEditModal(appointment)
}
</script>
