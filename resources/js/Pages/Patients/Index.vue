<template>
  <EntityIndexPage
    :title="t('patients.title')"
    :subtitle="t('patients.subtitle')"
    :pages="pages"
    :lastSyncLabel="lastSyncLabel"
    :lastSyncText="t('common.lastSync')"
    :syncing="syncing"
    :onSyncNow="onSyncNow"
    :searchPlaceholder="t('filters.searchPlaceholder')"
    v-model:search="search"
    v-model:page="page"
    v-model:pageSize="pageSize"
    v-model:filters="filters"
  >
    <template #header-actions>
      <CreateUpdateButton :label="t('patients.createTitle')" icon="Plus" @click="onCreatePatient" />
    </template>
    <template #default="{ search, searchLive, page, per_page, filters }">
      <ListPatients :businessId="businessId" :search="search" :searchLive="searchLive" :page="page" :per_page="per_page" :filters="filters" />
    </template>
  </EntityIndexPage>
</template>

<script setup lang="ts">
import EntityIndexPage from '@components/pages/EntityIndexPage.vue'
import CreateUpdateButton from '@components/ui/buttons/CreateUpdateButton.vue'
import ListPatients from '../../modules/patients/ui/ListPatients.vue'
import { ref, computed } from 'vue'
import { useDebounceFn } from '../../common/utils/debounce'
import { useAuthStore } from '../../stores/auth'
import { pinia } from '../../stores'
import { usePatientsCatalog } from '../../modules/patients/catalog/patients.store'
import { storeToRefs } from 'pinia'
import { useFilteredPagedList } from '../../common/lists/useFilteredPagedList'
import { useEntityIndex } from '../../common/lists/useEntityIndex'
import { patientsKeys } from '../../modules/patients/data/keys'
import { resyncStalePatients } from '../../modules/patients/data/queries'
import { router } from '@inertiajs/vue3'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const search = ref('')
const page = ref(1)
const pageSize = ref(10)
const filters = ref({})

const syncing = ref(false)
const auth = useAuthStore(pinia)
const businessId = computed(() => Number(auth?.user?.business_id || 0))
const store = usePatientsCatalog(pinia)
const { records } = storeToRefs(store)
const { meta } = useFilteredPagedList(records, { businessIdRef: businessId, searchRef: search, pageRef: page, perPageRef: pageSize, matchFn: ((e, t) => {
  const term = String(t || '').toLowerCase(); if (!term) return true
  const name = String(e?.name || '').toLowerCase()
  const email = String(e?.email || '').toLowerCase()
  const phone = String(e?.phone || '').toLowerCase()
  return name.includes(term) || email.includes(term) || phone.includes(term)
}) as any, scopeFn: ((arr) => arr) as any })
const { pages, lastSyncLabel, onSyncNow } = useEntityIndex(businessId, store, patientsKeys, resyncStalePatients, { searchRef: search, pageRef: page, pageSizeRef: pageSize, filtersRef: filters })

function onCreatePatient(){ router.visit('/patients/create') }
</script>
