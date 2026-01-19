<template>
  <EntityIndexPage
    ref="entityIndexPageRef"
    title-icon="Package"
    :title="t('servicePackages.title')"
    :subtitle="t('servicePackages.subtitle')"
    :title-page="t('servicePackages.titlePage')"
    :subtitle-page="t('servicePackages.subtitlePage')"
    :pages="pages"
    :lastSyncLabel="lastSyncLabel"
    :lastSyncText="t('common.lastSync')"
    :syncing="syncing"
    :onSyncNow="onSyncNow"
    :searchPlaceholder="t('servicePackages.searchPlaceholder')"
    v-model:search="search"
    v-model:page="page"
    v-model:pageSize="pageSize"
    v-model:filters="filters"
    v-model:editingEntity="editingEntity"
    :formComponent="ServicePackageForm"
    :formModalTitle="t('servicePackages.newPackage')"
    :formModalSubtitle="t('servicePackages.creatingNewPackage')"
    :formModalEditTitle="t('servicePackages.editPackage')"
    :formModalEditSubtitle="t('servicePackages.editingPackage')"
    :createButtonLabel="t('servicePackages.newPackage')"
  >
    <template #header-actions>
      <FiltersButton :categories="servicePackageFilterCategories" v-model:modelValue="filters" :persistInUrl="true" paramPrefix="spf" :counts="filterCounts" />
    </template>
    <template #pre-body-content>
      <StatCard
        class="col-span-12 md:col-span-3"
        :title="t('servicePackages.stats.totalPackages')"
        :delta-sufix="t('servicePackages.stats.deltaSuffix')"
        :value="20"
        :delta="0"
        icon="CircleDollarSign"
        variant="sky"
        variantStyle="soft"
      />
      <StatCard
        class="col-span-12 md:col-span-3"
        :title="t('servicePackages.stats.topPackages')"
        :delta-sufix="t('servicePackages.stats.deltaSuffix')"
        :value="3"
        :delta="0"
        icon="CircleDollarSign"
        variant="sky"
        variantStyle="soft"
      />
      <StatCard
        class="col-span-12 md:col-span-3"
        :title="t('servicePackages.stats.topScheduled')"
        :delta-sufix="t('servicePackages.stats.deltaSuffix')"
        :value="5"
        :delta="0"
        icon="CircleDollarSign"
        variant="sky"
        variantStyle="soft"
      />
      <StatCard
        class="col-span-12 md:col-span-3"
        :title="t('servicePackages.stats.topForgotten')"
        :delta-sufix="t('servicePackages.stats.deltaSuffix')"
        :value="15"
        :delta="0"
        icon="CircleDollarSign"
        variant="sky"
        variantStyle="soft"
      />
    </template>
    <template #default="{ search, searchLive, page, per_page, filters }">
      <ListServicePackages
        class="card-lg"
        :businessId="businessId"
        :search="search"
        :searchLive="searchLive"
        :page="page"
        :per_page="per_page"
        :filters="filters"
        :onCreate="() => entityIndexPageRef?.openFormModal()"
        @edit-click="handleEditServicePackage"
        @delete-click="handleDeleteServicePackage"
      />
    </template>
  </EntityIndexPage>
</template>

<script setup lang="ts">
import { logger } from '@/utils/logger'
import EntityIndexPage from '@components/pages/EntityIndexPage.vue'
import FiltersButton from '@components/ui/buttons/FiltersButton'
import StatCard        from '@components/ui/StatCard.vue'
import ListServicePackages from '@modules/service_packages/ui/ListServicePackages.vue'
import ServicePackageForm from '@modules/service_packages/ui/ServicePackageForm.vue'
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { useServicePackagesCatalog } from '@modules/service_packages/catalog/service_packages.store'
import { storeToRefs } from 'pinia'
import { useFilteredPagedList } from '@common/lists/useFilteredPagedList'
import { useEntityIndex } from '@common/lists/useEntityIndex'
import { servicePackageMatches, scopeByBusiness } from '@modules/service_packages/utils/filter'
import { servicePackagesKeys, keyToString } from '@modules/service_packages/data/keys'
import { resyncStaleServicePackages } from '@modules/service_packages/data/queries'
import { useFilterCounts } from '@composables/useFilterCounts'
import { FilterCategoryFactory } from '@common/filters/factory/FilterCategoryFactory'
import type { ServicePackage } from '@modules/service_packages/domain/model'
import { useRemoveServicePackage } from '@modules/service_packages/data/queries'

const { t } = useI18n()

const search = ref('')
const page = ref(1)
const pageSize = ref(5)
const filters = ref({})
const editingEntity = ref<ServicePackage | null>(null)
const entityIndexPageRef = ref<InstanceType<typeof EntityIndexPage> | null>(null)

// Obtém businessId para a factory
const auth = useAuthStore(pinia)
const businessId = computed(() => Number(auth?.user?.business_id || 0))

// Cria factory de filtros
const filterFactory = new FilterCategoryFactory(businessId)

// Cria os filtros uma vez (fora do computed para evitar recriação)
const statusFilterRef = filterFactory.createLookupFilter({
  key: 'status',
  lookupType: 'service_package_status',
  label: t('servicePackages.filters.status'),
  icon: 'BadgeCheck',
  field: 'is_active',
  selection: 'single',
  valueMapper: (sp: any) => sp?.is_active ? 'active' : 'inactive'
})

const createdAtFilter = filterFactory.createPeriodFilter({
  key: 'criado_em',
  label: t('servicePackages.filters.createdAt'),
  title: t('servicePackages.filters.createdPeriod'),
  icon: 'Calendar'
})

// Define as categorias de filtros usando a nova arquitetura
const servicePackageFilterCategories = computed(() => {
  return [
    statusFilterRef.value,
    createdAtFilter
  ]
})

const syncing = ref(false)
const store = useServicePackagesCatalog(pinia)
const { records } = storeToRefs(store)
const { meta } = useFilteredPagedList(records, { businessIdRef: businessId, searchRef: search, pageRef: page, perPageRef: pageSize, matchFn: servicePackageMatches as any, scopeFn: ((arr, bid) => scopeByBusiness(arr, bid)) as any })
const { pages, lastSyncLabel, onSyncNow } = useEntityIndex(businessId, store, servicePackagesKeys, resyncStaleServicePackages, { searchRef: search, pageRef: page, pageSizeRef: pageSize, filtersRef: filters })

const { filterCounts } = useFilterCounts({
  search,
  filters,
  records,
  businessId,
  filterCategories: servicePackageFilterCategories,
  matchFunction: servicePackageMatches,
  summaryKeyGenerator: (businessId, params) => keyToString(servicePackagesKeys.summary(businessId, params)),
  store,
  scopeFunction: scopeByBusiness
})

const handleEditServicePackage = (servicePackage: ServicePackage) => {
  editingEntity.value = servicePackage
  entityIndexPageRef.value?.openEditModal(servicePackage)
}

const removeMutation = useRemoveServicePackage()

const handleDeleteServicePackage = async (servicePackage: ServicePackage) => {
  const id = Number(servicePackage?.id ?? 0)
  if (!id) {
    return
  }

  try {
    await removeMutation.mutateAsync(id)
    // A mutation já atualiza o catálogo automaticamente
    // Força sincronização para garantir dados atualizados
    await onSyncNow()
  } catch (error) {
    // As notificações de erro já são tratadas no onError do mutation
    logger.error('Erro ao excluir pacote de serviço:', error)
  }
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

