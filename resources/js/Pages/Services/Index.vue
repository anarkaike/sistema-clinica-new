<template>
  <EntityIndexPage
    :title="t('services.title')"
    :subtitle="t('services.subtitle')"
    :pages="pages"
    :lastSyncLabel="lastSyncLabel"
    :lastSyncText="t('common.lastSync')"
    :syncing="syncing"
    :onSyncNow="onSyncNow"
    :searchPlaceholder="t('services.searchPlaceholder')"
    v-model:search="search"
    v-model:page="page"
    v-model:pageSize="pageSize"
    v-model:filters="filters"
  >
    <template #header-actions>
      <CreateUpdateButton :label="t('services.newService')" icon="Plus" @click="onCreateService" />
    </template>
    <template #toolbar>
      <FiltersButton :categories="serviceFilterCategories" v-model:modelValue="filters" :persistInUrl="true" paramPrefix="sf" />
    </template>
    <template #default="{ search, searchLive, page, per_page, filters }">
      <ListServices :businessId="businessId" :search="search" :searchLive="searchLive" :page="page" :per_page="per_page" :filters="filters" />
    </template>
  </EntityIndexPage>
</template>

<script setup>
import EntityIndexPage from '@components/pages/EntityIndexPage.vue'
import CreateUpdateButton from '@components/ui/buttons/CreateUpdateButton.vue'
import FiltersButton from '@components/ui/buttons/FiltersButton'
import ListServices from '../../modules/services/ui/ListServices.vue'

import { ref, computed, watch } from 'vue'
import { pinia } from '../../stores'
import { useAuthStore } from '../../stores/auth'
import { useServicesCatalog } from '../../modules/services/catalog/services.store'
import { storeToRefs } from 'pinia'
import { useFilteredPagedList } from '../../common/lists/useFilteredPagedList'
import { useEntityIndex } from '../../common/lists/useEntityIndex'
import { serviceMatches, scopeByBusiness } from '../../modules/services/utils/filter'
import { servicesKeys } from '../../modules/services/data/keys'
import { resyncStaleServices } from '../../modules/services/data/queries'
import { useServiceStatusOptions } from '../../modules/services/data/lookups'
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
const store = useServicesCatalog(pinia)
const { records } = storeToRefs(store)
const { meta } = useFilteredPagedList(records, { businessIdRef: businessId, searchRef: search, pageRef: page, perPageRef: pageSize, matchFn: serviceMatches, scopeFn: (arr, bid) => scopeByBusiness(arr, bid) })

const { pages, lastSyncLabel, onSyncNow } = useEntityIndex(businessId, store, servicesKeys, resyncStaleServices, { searchRef: search, pageRef: page, pageSizeRef: pageSize, filtersRef: filters })

function onCreateService(){ router.visit('/services/create') }
</script>
const serviceStatusOptions = useServiceStatusOptions('value')
const serviceFilterCategories = computed(() => ([
  { key:'status', label: t('services.status'), icon:'BadgeCheck', type:'options', selection:'single', options: serviceStatusOptions.data?.value || [] }
]))
