<template>
  <EntityIndexPage
    :title="t('sales.title')"
    :subtitle="t('sales.subtitle')"
    :pages="pages"
    :lastSyncLabel="lastSyncLabel"
    :lastSyncText="t('common.lastSync')"
    :syncing="syncing"
    :onSyncNow="onSyncNow"
    :searchPlaceholder="t('sales.searchPlaceholder')"
    v-model:search="search"
    v-model:page="page"
    v-model:pageSize="pageSize"
    v-model:filters="filters"
  >
    <template #header-actions>
      <CreateUpdateButton :label="t('sales.createTitle')" icon="Plus" @click="onCreateSale" />
    </template>
    <template #default="{ search, searchLive, page, per_page, filters }">
      <ListSales :businessId="businessId" :search="search" :searchLive="searchLive" :page="page" :per_page="per_page" :filters="filters" />
    </template>
  </EntityIndexPage>
</template>

<script setup lang="ts">
import EntityIndexPage from '@components/pages/EntityIndexPage.vue'
import CreateUpdateButton from '@components/ui/buttons/CreateUpdateButton.vue'
import ListSales from '../../modules/sales/ui/ListSales.vue'
import { ref, computed } from 'vue'
import { useAuthStore } from '../../stores/auth'
import { pinia } from '../../stores'
import { useSalesCatalog } from '../../modules/sales/catalog/sales.store'
import { storeToRefs } from 'pinia'
import { useFilteredPagedList } from '../../common/lists/useFilteredPagedList'
import { useEntityIndex } from '../../common/lists/useEntityIndex'
import { saleMatches, scopeByBusiness } from '../../modules/sales/utils/filter'
import { salesKeys } from '../../modules/sales/data/keys'
import { resyncStaleSales } from '../../modules/sales/data/queries'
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
const store = useSalesCatalog(pinia)
const { records } = storeToRefs(store)
const { meta } = useFilteredPagedList(records, { businessIdRef: businessId, searchRef: search, pageRef: page, perPageRef: pageSize, matchFn: saleMatches as any, scopeFn: ((arr, bid) => scopeByBusiness(arr, bid)) as any })
const { pages, lastSyncLabel, onSyncNow } = useEntityIndex(businessId, store, salesKeys, resyncStaleSales, { searchRef: search, pageRef: page, pageSizeRef: pageSize, filtersRef: filters })

function onCreateSale(){ router.visit('/sales/create') }
</script>
