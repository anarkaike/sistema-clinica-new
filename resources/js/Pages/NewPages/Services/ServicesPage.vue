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
  >
    <template #header-actions>
      <FiltersButton :categories="serviceFilterCategories" v-model:modelValue="filters" :persistInUrl="true" paramPrefix="uf" :counts="filterCounts" />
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
        @edit-click="handleEditService"
        @delete-click="handleDeleteService"
      />
    </template>
  </EntityIndexPage>
</template>

<script setup lang="ts">
import EntityIndexPage from '@components/pages/EntityIndexPage.vue'
import CreateUpdateButton from '@components/ui/buttons/CreateUpdateButton.vue'
import FiltersButton from '@components/ui/buttons/FiltersButton'
import ListServices from '../../../modules/services/ui/ListServices.vue'
import ServiceForm from '../../../modules/services/ui/ServiceForm.vue'
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '../../../stores/auth'
import { pinia } from '../../../stores'
import { useServicesCatalog } from '../../../modules/services/catalog/services.store'
import { storeToRefs } from 'pinia'
import { useFilteredPagedList } from '../../../common/lists/useFilteredPagedList'
import { useEntityIndex } from '../../../common/lists/useEntityIndex'
import { serviceMatches, scopeByBusiness } from '../../../modules/services/utils/filter'
import { servicesKeys, keyToString } from '../../../modules/services/data/keys'
import { resyncStaleServices } from '../../../modules/services/data/queries'
import { useServiceStatusOptions } from '../../../modules/services/data/lookups'
import { useFilterCounts } from '@/composables/useFilterCounts'
import type { Service } from '../../../modules/services/domain/model'

const { t } = useI18n()

const search = ref('')
const page = ref(1)
const pageSize = ref(5)
const filters = ref({})
const editingEntity = ref<Service | null>(null)
const entityIndexPageRef = ref<InstanceType<typeof EntityIndexPage> | null>(null)

const serviceStatusOptions = useServiceStatusOptions('value')

const serviceFilterCategories = computed(() => ([
  // FILTRO DE STATUS
  {
    key:'status', icon:'BadgeCheck', label: t('services.filters.status'), type:'options', selection:'single',
    options: serviceStatusOptions.data?.value || []
  },

  // FILTRO DE PERFIL DE USUÁRIO
  {
    key:'perfil', icon:'Services', field:'role', label: t('services.filters.profile'), type:'options',
    searchable:true, searchPlaceholder: t('services.filters.searchProfiles'), selection:'multiple',
    options:[
      { value:'admin', label: t('services.filters.admin') },
      { value:'operador', label: t('services.filters.operator') },
      { value:'recepcao', label: t('services.filters.reception') }
    ]
  },

  // FILTRO DE DATA DE CRIAÇÃO
  {
    key:'criado_em', icon:'Calendar', label: t('services.filters.createdAt'), type:'period', title: t('services.filters.createdPeriod')
  },

  // FILTRO DE HORA DE ACESSO
  {
    key:'hora_acesso', icon:'Clock', label: t('services.filters.accessTime'), type:'time_range', title: t('services.filters.accessTimeRange')
  }
]))

const syncing = ref(false)

const auth = useAuthStore(pinia)
const businessId = computed(() => Number(auth?.user?.business_id || 0))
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
  // TODO: Implementar lógica de exclusão
  console.log('Delete service:', service)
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
