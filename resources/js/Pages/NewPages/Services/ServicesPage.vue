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
import { ref, computed, watch } from 'vue'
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
import { useRoleOptions } from '../../../modules/roles/data/options'
import { useListRoles } from '../../../modules/roles/data/queries'
import type { Service } from '../../../modules/services/domain/model'

const { t } = useI18n()

const search = ref('')
const page = ref(1)
const pageSize = ref(5)
const filters = ref({})
const editingEntity = ref<Service | null>(null)
const entityIndexPageRef = ref<InstanceType<typeof EntityIndexPage> | null>(null)

const serviceStatusOptions = useServiceStatusOptions('value')

// Carrega roles dinamicamente (roles são globais, então businessId pode ser 0 ou qualquer valor)
const auth = useAuthStore(pinia)
const businessId = computed(() => Number(auth?.user?.business_id || 0))
const rolesParams = computed(() => ({ search: '', page: 1, per_page: 100, filters: {} }))
// Roles são globais, mas useListRoles ainda precisa de um businessId (pode ser qualquer valor)
// Usamos o businessId atual para garantir que a query seja executada corretamente
const rolesQuery = useListRoles(businessId.value || 0, rolesParams)
const { options: roleOptionsFromCatalog } = useRoleOptions()

// Garante que os roles sejam carregados quando o businessId estiver disponível
watch(() => businessId.value, () => {
  // Força refetch quando businessId muda
  if (businessId.value > 0) {
    try {
      rolesQuery.refetch?.()
    } catch (e) {
      // Ignora erros silenciosamente
    }
  }
}, { immediate: true })

// Computed que combina dados do query e do catálogo para garantir que sempre temos dados
const roleOptions = computed(() => {
  // Primeiro tenta usar dados do catálogo (mais rápido e reativo)
  const catalogOptions = roleOptionsFromCatalog.value || []
  if (catalogOptions.length > 0) {
    return catalogOptions
  }
  
  // Se catálogo vazio, tenta usar dados do query diretamente
  // O useQuery retorna { data: { ids, meta, rows } }
  const queryData = rolesQuery.data?.value
  const queryRows = queryData?.rows || []
  
  if (Array.isArray(queryRows) && queryRows.length > 0) {
    return queryRows
      .filter((role: any) => role?.slug && role?.role_name)
      .map((role: any) => ({
        value: role.slug,
        label: role.role_name,
        id: role.id,
        description: role.description
      }))
      .sort((a: any, b: any) => a.label.localeCompare(b.label))
  }
  
  return []
})

const serviceFilterCategories = computed(() => {
  // Garante que as opções sejam únicas e filtradas
  // O useQuery retorna { data: LookupOption[] }, então acessamos diretamente serviceStatusOptions.data
  const rawOptions = (serviceStatusOptions.data as any)?.value || serviceStatusOptions.data || []
  const statusOptions = Array.isArray(rawOptions) 
    ? rawOptions.filter((opt: any, index: number, self: any[]) => 
        index === self.findIndex((o: any) => o.value === opt.value)
      )
    : []
  
  // Opções de roles dinâmicas do catálogo
  const profileOptions = roleOptions.value || []
  
  return [
    // FILTRO DE STATUS
    {
      key:'status', field:'is_active', icon:'BadgeCheck', label: t('services.filters.status'), type:'options', selection:'single',
      options: statusOptions,
      // Função auxiliar para mapear is_active (boolean) para valor do lookup (string)
      valueMapper: (service: any) => service?.is_active ? 'active' : 'inactive'
    },

    // FILTRO DE PERFIL DE USUÁRIO (dinâmico)
    {
      key:'perfil', icon:'Services', field:'role', label: t('services.filters.profile'), type:'options',
      searchable:true, searchPlaceholder: t('services.filters.searchProfiles'), selection:'multiple',
      options: profileOptions
    },

    // FILTRO DE DATA DE CRIAÇÃO
    {
      key:'criado_em', icon:'Calendar', label: t('services.filters.createdAt'), type:'period', title: t('services.filters.createdPeriod')
    },

    // FILTRO DE HORA DE ACESSO
    {
      key:'hora_acesso', icon:'Clock', label: t('services.filters.accessTime'), type:'time_range', title: t('services.filters.accessTimeRange')
    }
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
