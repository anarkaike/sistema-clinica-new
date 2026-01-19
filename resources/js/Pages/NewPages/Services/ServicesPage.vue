<template>
  <EntityIndexPage
    ref="entityIndexPageRef"
    title-icon="Menu"
    :title="t('entities.service.title')"
    :subtitle="t('entities.service.subtitle')"
    :title-page="t('entities.service.titlePage')"
    :subtitle-page="t('entities.service.subtitlePage')"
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
    v-model:editingEntity="editingEntity"
    :formComponent="ServiceForm"
    :formModalTitle="t('services.newService')"
    :formModalSubtitle="t('services.creatingNewService')"
    :formModalEditTitle="t('services.editService')"
    :formModalEditSubtitle="t('services.editingService')"
    :createButtonLabel="t('services.newService')"
    :title-links="[{
      label: t('services.categories'),
      icon: 'Category',
      to: '/configuracoes/procedimentos'
    }]"
  >
    <template #header-actions>
      <FiltersButton :categories="serviceFilterCategories" v-model:modelValue="filters" :persistInUrl="true" paramPrefix="uf" :counts="filterCounts" />
    </template>
    <template #pre-body-content>
      <StatCard class="col-span-12 md:col-span-3" title="Total de Procedimentos" delta-sufix=" usuários inativos" :value="20" :delta="0" icon="CircleDollarSign" variant="sky" variantStyle="soft" />
      <StatCard class="col-span-12 md:col-span-3" title="Top Procedimentos" delta-sufix=" usuários inativos" :value="3" :delta="0" icon="CircleDollarSign" variant="sky" variantStyle="soft" />
      <StatCard class="col-span-12 md:col-span-3" title="Top Agendados" delta-sufix=" usuários inativos" :value="5" :delta="0" icon="CircleDollarSign" variant="sky" variantStyle="soft" />
      <StatCard class="col-span-12 md:col-span-3" title="Top Esquecidos" delta-sufix=" usuários inativos" :value="15" :delta="0" icon="CircleDollarSign" variant="sky" variantStyle="soft" />
    </template>
    <template #default="{ search, searchLive, page, per_page, filters }">
      <ListServices
        class="card-lg"
        :businessId="businessId"
        :search="search"
        :searchLive="searchLive"
        :page="page"
        :per_page="per_page"
        :filters="filters"
        :onCreate="() => entityIndexPageRef?.openFormModal()"
        @edit-click="handleEditService"
        @delete-click="handleDeleteService"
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
import ListServices from '@modules/services/ui/ListServices.vue'
import ServiceForm from '@modules/services/ui/ServiceForm.vue'
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { router } from '@inertiajs/vue3'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { useServicesCatalog } from '@modules/services/catalog/services.store'
import { storeToRefs } from 'pinia'
import { useFilteredPagedList } from '@common/lists/useFilteredPagedList'
import { useEntityIndex } from '@common/lists/useEntityIndex'
import { serviceMatches, scopeByBusiness } from '@modules/services/utils/filter'
import { servicesKeys, keyToString } from '@modules/services/data/keys'
import { resyncStaleServices } from '@modules/services/data/queries'
import { useFilterCounts } from '@composables/useFilterCounts'
import { FilterCategoryFactory } from '@common/filters/factory/FilterCategoryFactory'
import type { Service } from '@modules/services/domain/model'

const { t } = useI18n()

const search = ref('')
const page = ref(1)
const pageSize = ref(5)
const filters = ref({})
const editingEntity = ref<Service | null>(null)
const entityIndexPageRef = ref<InstanceType<typeof EntityIndexPage> | null>(null)

// Obtém businessId para a factory
const auth = useAuthStore(pinia)
const businessId = computed(() => {
  // Tenta obter business_id de múltiplas fontes (fallback)
  return Number(
    auth?.business?.business_id ||
    auth?.membership?.business_id ||
    auth?.user?.business_id ||
    0
  )
})

// Log para debug
watch(businessId, (newId) => {
  logger.log('[ServicesPage] businessId mudou para:', newId)
}, { immediate: true })

// Cria factory de filtros
const filterFactory = new FilterCategoryFactory(businessId)

// Cria os filtros uma vez (fora do computed para evitar recriação)
const statusFilterRef = filterFactory.createLookupFilter({
  key: 'status',
  lookupType: 'service_status',
  label: t('services.filters.status'),
  icon: 'BadgeCheck',
  field: 'is_active',
  selection: 'single',
  valueMapper: (service: any) => service?.is_active ? 'active' : 'inactive'
})

const profileFilterRef = filterFactory.createProviderFilter({
  key: 'perfil',
  providerKey: 'user_profile',
  label: t('services.filters.profile'),
  icon: 'Services',
  field: 'role',
  searchable: true,
  searchPlaceholder: t('services.filters.searchProfiles'),
  selection: 'multiple'
})

// Log para debug do filtro de perfil
watch(profileFilterRef, (filter) => {
  logger.log('[ServicesPage] Filtro de perfil atualizado:', {
    key: filter.key,
    optionsCount: filter.options?.length || 0,
    options: filter.options
  })
}, { immediate: true, deep: true })

const createdAtFilter = filterFactory.createPeriodFilter({
  key: 'criado_em',
  label: t('services.filters.createdAt'),
  title: t('services.filters.createdPeriod'),
  icon: 'Calendar'
})

const accessTimeFilter = filterFactory.createTimeRangeFilter({
  key: 'hora_acesso',
  label: t('services.filters.accessTime'),
  title: t('services.filters.accessTimeRange'),
  icon: 'Clock'
})

// Define as categorias de filtros usando a nova arquitetura
const serviceFilterCategories = computed(() => {
  return [
    statusFilterRef.value,
    profileFilterRef.value,
    createdAtFilter,
    accessTimeFilter
  ]
})

const syncing = ref(false)
const store = useServicesCatalog(pinia)
const { records } = storeToRefs(store)
const { meta } = useFilteredPagedList(records, { businessIdRef: businessId, searchRef: search, pageRef: page, perPageRef: pageSize, matchFn: serviceMatches as any, scopeFn: ((arr, bid) => scopeByBusiness(arr, bid)) as any })
const { pages, lastSyncLabel, onSyncNow } = useEntityIndex(businessId, store, servicesKeys, resyncStaleServices, { searchRef: search, pageRef: page, pageSizeRef: pageSize, filtersRef: filters })

const { filterCounts } = useFilterCounts({
  search,
  filters,
  records,
  businessId,
  filterCategories: serviceFilterCategories,
  matchFunction: serviceMatches,
  summaryKeyGenerator: (businessId, params) => keyToString(servicesKeys.summary(businessId, params)),
  store,
  scopeFunction: scopeByBusiness
})

const handleEditService = (service: Service) => {
  editingEntity.value = service
  entityIndexPageRef.value?.openEditModal(service)
}

const handleDeleteService = (service: Service) => {
  if (confirm('Tem certeza que deseja excluir este serviço?')) {
    router.delete(`/services/${service.id}`, {
      onSuccess: () => {
        // Refresh the list
        onSyncNow()
      },
      onError: () => {
        alert('Erro ao excluir serviço')
      }
    })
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
