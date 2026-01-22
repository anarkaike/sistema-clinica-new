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
import ListTransactions from '@modules/transactions/ui/ListTransactions.vue'
import { ref, computed } from 'vue'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { useTransactionsCatalog } from '@modules/transactions/catalog/transactions.store'
import { storeToRefs } from 'pinia'
import { transactionsKeys, keyToString } from '@modules/transactions/data/keys'
import { resyncStaleTransactions } from '@modules/transactions/data/queries'
import type { Transaction } from '@modules/transactions/domain/model'
import { useI18n } from 'vue-i18n'
import { useEntityPage } from '@common/lists/useEntityPage'
const { t } = useI18n()

const syncing = ref(false)
const auth = useAuthStore(pinia)
const { businessId } = storeToRefs(auth)
const saleId = ref(0)
const store = useTransactionsCatalog(pinia)
const filterCategories = computed(() => [])
const {
  search,
  page,
  pageSize,
  filters,
  pages,
  lastSyncLabel,
  onSyncNow
} = useEntityPage<Transaction>({
  store,
  keys: transactionsKeys,
  resyncFn: resyncStaleTransactions,
  matchFn: () => true,
  scopeFn: (arr, bid) => arr.filter(x => x?.business_id == null || x?.business_id === bid),
  filterCategories,
  keyToString,
  businessIdRef: businessId
})
</script>
