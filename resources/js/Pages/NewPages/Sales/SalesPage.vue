<template>
  <EntityIndexPage
    ref="entityIndexPageRef"
    title-icon="Menu"
    :title="t('sales.title')"
    :subtitle="t('sales.subtitle')"
    :title-page="t('sales.titlePage')"
    :subtitle-page="t('sales.subtitlePage')"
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
    v-model:editingEntity="editingEntity"
    :formComponent="SaleForm"
    :formModalTitle="t('sales.newSale')"
    :formModalSubtitle="t('sales.creatingNewSale')"
    :formModalEditTitle="t('sales.editSale')"
    :formModalEditSubtitle="t('sales.editingSale')"
    :createButtonLabel="t('sales.newSale')"
  >
    <template #header-actions>
      <FiltersButton :categories="saleFilterCategories" v-model:modelValue="filters" :persistInUrl="true" paramPrefix="sf" :counts="filterCounts" />
    </template>
    <template #pre-body-content>
      <StatCard class="col-span-12 md:col-span-3" title="Total de Vendas" delta-sufix=" vendas inativas" :value="20" :delta="0" icon="CircleDollarSign" variant="sky" variantStyle="soft" />
      <StatCard class="col-span-12 md:col-span-3" title="Vendas Concluídas" delta-sufix=" vendas pendentes" :value="15" :delta="0" icon="CircleDollarSign" variant="sky" variantStyle="soft" />
      <StatCard class="col-span-12 md:col-span-3" title="Vendas Pendentes" delta-sufix=" vendas concluídas" :value="5" :delta="0" icon="CircleDollarSign" variant="sky" variantStyle="soft" />
      <StatCard class="col-span-12 md:col-span-3" title="Vendas Canceladas" delta-sufix=" vendas ativas" :value="2" :delta="0" icon="CircleDollarSign" variant="sky" variantStyle="soft" />
    </template>
    <template #default="{ search, searchLive, page, per_page, filters }">
      <ListSales
        class="card-lg"
        :businessId="businessId"
        :search="search"
        :searchLive="searchLive"
        :page="page"
        :per_page="per_page"
        :filters="filters"
        :onCreate="() => entityIndexPageRef?.openFormModal()"
        @edit-click="handleEditSale"
        @delete-click="handleDeleteSale"
      />
    </template>
  </EntityIndexPage>
</template>

<script setup lang="ts">
import { logger } from '@/utils/logger'
import EntityIndexPage from '@components/pages/EntityIndexPage.vue'
import CreateUpdateButton from '@components/ui/buttons/CreateUpdateButton.vue'
import FiltersButton from '@components/ui/buttons/FiltersButton'
import StatCard from '@components/ui/StatCard.vue'
import ListSales from '@modules/sales/ui/ListSales.vue'
import SaleForm from '@modules/sales/ui/SaleForm.vue'
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { useSalesCatalog } from '@modules/sales/catalog/sales.store'
import { storeToRefs } from 'pinia'
import { useFilteredPagedList } from '@common/lists/useFilteredPagedList'
import { useEntityIndex } from '@common/lists/useEntityIndex'
import { saleMatches, scopeByBusiness } from '@modules/sales/utils/filter'
import { salesKeys, keyToString } from '@modules/sales/data/keys'
import { resyncStaleSales } from '@modules/sales/data/queries'
import { useFilterCounts } from '@composables/useFilterCounts'
import { FilterCategoryFactory } from '@common/filters/factory/FilterCategoryFactory'
import type { Sale } from '@modules/sales/domain/model'

const { t } = useI18n()

const search = ref('')
const page = ref(1)
const pageSize = ref(5)
const filters = ref({})
const editingEntity = ref<Sale | null>(null)
const entityIndexPageRef = ref<InstanceType<typeof EntityIndexPage> | null>(null)

const auth = useAuthStore(pinia)
const businessId = computed(() => {
  return Number(
    auth?.business?.business_id ||
    auth?.membership?.business_id ||
    auth?.user?.business_id ||
    0
  )
})

watch(businessId, (newId) => {
  logger.log('[SalesPage] businessId mudou para:', newId)
}, { immediate: true })

const filterFactory = new FilterCategoryFactory(businessId)

const statusFilterRef = filterFactory.createLookupFilter({
  key: 'status',
  lookupType: 'sale_status',
  label: t('sales.filters.status'),
  icon: 'BadgeCheck',
  field: 'status',
  selection: 'single',
  valueMapper: (sale: any) => sale?.status
})

const createdAtFilter = filterFactory.createPeriodFilter({
  key: 'criado_em',
  label: t('sales.filters.createdAt'),
  title: t('sales.filters.createdPeriod'),
  icon: 'Calendar'
})

const saleFilterCategories = computed(() => {
  return [
    statusFilterRef.value,
    createdAtFilter
  ]
})

const syncing = ref(false)
const store = useSalesCatalog(pinia)
const { records } = storeToRefs(store)
const { meta } = useFilteredPagedList(records, { businessIdRef: businessId, searchRef: search, pageRef: page, perPageRef: pageSize, matchFn: saleMatches as any, scopeFn: ((arr, bid) => scopeByBusiness(arr, bid)) as any })
const { pages, lastSyncLabel, onSyncNow } = useEntityIndex(businessId, store, salesKeys, resyncStaleSales, { searchRef: search, pageRef: page, pageSizeRef: pageSize, filtersRef: filters })

const { filterCounts } = useFilterCounts({
  search,
  filters,
  records,
  businessId,
  filterCategories: saleFilterCategories,
  matchFunction: saleMatches,
  summaryKeyGenerator: (businessId, params) => keyToString(salesKeys.summary(businessId, params)),
  store,
  scopeFunction: scopeByBusiness
})

const handleEditSale = (sale: Sale) => {
  editingEntity.value = sale
  entityIndexPageRef.value?.openEditModal(sale)
}

const handleDeleteSale = (sale: Sale) => {
  logger.log('Delete sale:', sale)
}
</script>

<style scoped>
.settings-header-select :deep(.ant-select-selector) {
  padding-left: 28px !important;
  height: 32px !important;
}
.settings-header-select :deep(.ant-select-item-option-content) {
  display: flex;
  align-items: center;
  gap: 8px;
}
</style>

<style scoped>
:deep(.ant-tabs-tab-active) {
  background: rgba(255,255,255,0.1) !important;

  border-top-width: 1px !important;
  border-top-color: #CCC !important;

  border-left-width: 2px !important;
  border-left-color: #CCC !important;

  border-right-width: 2px !important;
  border-right-color: #CCC !important;
  margin-left: 5px !important;
  margin-right: 5px !important;
}
</style>