<template>
  <EntityIndexPage
    :title="t('transactions.title')"
    :subtitle="t('transactions.subtitle')"
    :pages="pages"
    :lastSyncLabel="lastSyncLabel"
    :lastSyncText="t('common.lastSync')"
    :syncing="syncing"
    :onSyncNow="onSyncNow"
    :searchPlaceholder="t('transactions.searchPlaceholder')"
    v-model:search="search"
    v-model:page="page"
    v-model:pageSize="pageSize"
    v-model:filters="filters"
  >
    <template #default="{ search, searchLive, page, per_page, filters }">
      <ListTransactions :businessId="businessId" :saleId="saleId" :page="page" :per_page="per_page" />
    </template>
  </EntityIndexPage>
</template>

<script setup lang="ts">
import EntityIndexPage from '@components/pages/EntityIndexPage.vue'
import ListTransactions from '../../modules/transactions/ui/ListTransactions.vue'
import { ref, computed } from 'vue'
import { useAuthStore } from '../../stores/auth'
import { pinia } from '../../stores'
import { useTransactionsCatalog } from '../../modules/transactions/catalog/transactions.store'
import { storeToRefs } from 'pinia'
import { useFilteredPagedList } from '../../common/lists/useFilteredPagedList'
import { useEntityIndex } from '../../common/lists/useEntityIndex'
import { transactionsKeys } from '../../modules/transactions/data/keys'
import { resyncStaleTransactions } from '../../modules/transactions/data/queries'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const search = ref('')
const page = ref(1)
const pageSize = ref(10)
const filters = ref({})

const syncing = ref(false)
const auth = useAuthStore(pinia)
const businessId = computed(() => Number(auth?.user?.business_id || 0))
const saleId = ref(0)
const store = useTransactionsCatalog(pinia)
const { records } = storeToRefs(store)
const { meta } = useFilteredPagedList(records, { businessIdRef: businessId, searchRef: search, pageRef: page, perPageRef: pageSize, matchFn: (() => true) as any, scopeFn: ((arr, bid) => arr.filter(x => x?.business_id == null || x?.business_id === bid)) as any })
const { pages, lastSyncLabel, onSyncNow } = useEntityIndex(businessId, store, transactionsKeys, resyncStaleTransactions, { searchRef: search, pageRef: page, pageSizeRef: pageSize, filtersRef: filters })
</script>

