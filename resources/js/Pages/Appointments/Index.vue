<template>
  <EntityIndexPage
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
  >
    <template #header-actions>
      <CreateUpdateButton :label="t('appointments.createTitle')" icon="Plus" @click="onCreateAppointment" />
    </template>
    <template #default="{ search, searchLive, page, per_page, filters }">
      <ListAppointments :businessId="businessId" :search="search" :searchLive="searchLive" :page="page" :per_page="per_page" :filters="filters" />
    </template>
  </EntityIndexPage>
</template>

<script setup>
import EntityIndexPage from '@components/pages/EntityIndexPage.vue'
import CreateUpdateButton from '@components/ui/buttons/CreateUpdateButton.vue'
import ListAppointments from '@modules/appointments/ui/ListAppointments.vue'
import { ref, computed } from 'vue'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { useAppointmentsCatalog } from '@modules/appointments/catalog/appointments.store'
import { storeToRefs } from 'pinia'
import { appointmentMatches, scopeByBusiness } from '@modules/appointments/utils/filter'
import { appointmentsKeys, keyToString } from '@modules/appointments/data/keys'
import { resyncStaleAppointments } from '@modules/appointments/data/queries'
import { useI18n } from 'vue-i18n'
import { router } from '@inertiajs/vue3'
import { useEntityPage } from '@common/lists/useEntityPage'

const { t } = useI18n()

const syncing = ref(false)

const auth = useAuthStore(pinia)
const businessId = computed(() => Number(auth?.user?.business_id || 0))
const store = useAppointmentsCatalog(pinia)
const filterCategories = computed(() => [])
const {
  search,
  page,
  pageSize,
  filters,
  pages,
  lastSyncLabel,
  onSyncNow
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

function onCreateAppointment() {
  router.visit('/appointments/create')
}
</script>

