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
import { useFilteredPagedList } from '@common/lists/useFilteredPagedList'
import { useEntityIndex } from '@common/lists/useEntityIndex'
import { appointmentMatches, scopeByBusiness } from '@modules/appointments/utils/filter'
import { appointmentsKeys } from '@modules/appointments/data/keys'
import { resyncStaleAppointments } from '@modules/appointments/data/queries'
import { useI18n } from 'vue-i18n'
import { router } from '@inertiajs/vue3'

const { t } = useI18n()

const search = ref('')
const page = ref(1)
const pageSize = ref(10)
const filters = ref({})
const syncing = ref(false)

const auth = useAuthStore(pinia)
const businessId = computed(() => Number(auth?.user?.business_id || 0))
const store = useAppointmentsCatalog(pinia)
const { records } = storeToRefs(store)
const { meta } = useFilteredPagedList(records, {
  businessIdRef: businessId,
  searchRef: search,
  pageRef: page,
  perPageRef: pageSize,
  matchFn: appointmentMatches,
  scopeFn: (arr, bid) => scopeByBusiness(arr, bid)
})

const { pages, lastSyncLabel, onSyncNow } = useEntityIndex(businessId, store, appointmentsKeys, resyncStaleAppointments, {
  searchRef: search,
  pageRef: page,
  pageSizeRef: pageSize,
  filtersRef: filters
})

function onCreateAppointment() {
  router.visit('/appointments/create')
}
</script>


