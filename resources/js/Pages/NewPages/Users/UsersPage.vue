<template>
  <EntityIndexPage
    ref="entityIndexPageRef"
    :title="t('users.title')"
    :subtitle="t('users.subtitle')"
    :title-page="t('users.titlePage')"
    :subtitle-page="t('users.subtitlePage')"
    :pages="pages"
    :lastSyncLabel="lastSyncLabel"
    :lastSyncText="t('common.lastSync')"
    :syncing="syncing"
    :onSyncNow="onSyncNow"
    :searchPlaceholder="t('users.searchPlaceholder')"
    v-model:search="search"
    v-model:page="page"
    v-model:pageSize="pageSize"
    v-model:filters="filters"
    v-model:editingEntity="editingEntity"
    :formComponent="UserForm"
    :formModalTitle="t('users.newUser')"
    :formModalSubtitle="t('components.modals.quickRegister')"
    :formModalEditTitle="t('users.editUser')"
    :formModalEditSubtitle="t('users.editingUser')"
    :createButtonLabel="t('users.newUser')"
  >
    <template #header-actions>
      <FiltersButton :categories="userFilterCategories" v-model:modelValue="filters" :persistInUrl="true" paramPrefix="uf" :counts="filterCounts" />
    </template>
    <template #default="{ search, searchLive, page, per_page, filters }">
      <div class="card-lg">
        <ListUsers
          :businessId="businessId"
          :search="search"
          :searchLive="searchLive"
          :page="page"
          :per_page="per_page"
          :filters="filters"
          @edit-click="handleEditUser"
          @delete-click="handleDeleteUser"
        />
      </div>
    </template>
  </EntityIndexPage>
</template>

<script setup lang="ts">
import EntityIndexPage from '@components/pages/EntityIndexPage.vue'
import FiltersButton from '@components/ui/buttons/FiltersButton'
import ListUsers from '@modules/users/ui/ListUsers.vue'
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { useUsersCatalog } from '@modules/users/catalog/users.store'
import { storeToRefs } from 'pinia'
import { useFilteredPagedList } from '@common/lists/useFilteredPagedList'
import { useEntityIndex } from '@common/lists/useEntityIndex'
import { userMatches, scopeByBusiness } from '@modules/users/utils/filter'
import { usersKeys, keyToString } from '@modules/users/data/keys'
import { resyncStale } from '@modules/users/data/queries'
import { useUserStatusOptions } from '@modules/users/data/lookups'
import UserForm from '@modules/users/ui/UserForm.vue'
import { useFilterCounts } from '@composables/useFilterCounts'
import type { User } from '@modules/users/domain/model'
import { FilterCategoryFactory } from '@common/filters/factory/FilterCategoryFactory'
import { useRemoveUser } from '@modules/users/data/queries'

const { t } = useI18n()
const search = ref('')
const page = ref(1)
const pageSize = ref(5)
const filters = ref({})
const editingEntity = ref<User | null>(null)
const entityIndexPageRef = ref<InstanceType<typeof EntityIndexPage> | null>(null)

const userStatusOptions = useUserStatusOptions('value')

const auth = useAuthStore(pinia)
// ⚠️ NOTA: business_id vem do auth.user (injetado pelo middleware HandleInertiaRequests para contexto de sessão)
// Isso é válido para contexto de sessão, mas users NÃO têm business_id diretamente na tabela
const businessId = computed(() => {
  // Tenta obter do auth.user (injetado pelo middleware)
  if (auth?.user?.business_id) {
    return Number(auth.user.business_id)
  }
  // Fallback: tenta obter do membership do auth
  if (auth?.membership?.business_id) {
    return Number(auth.membership.business_id)
  }
  // Fallback: tenta obter do business do auth
  if (auth?.business?.business_id) {
    return Number(auth.business.business_id)
  }
  return 0
})

// Cria factory de filtros
const filterFactory = new FilterCategoryFactory(businessId)

// Cria os filtros usando a factory
const statusFilterRef = filterFactory.createLookupFilter({
  key: 'status',
  lookupType: 'user_status',
  label: t('users.filters.status'),
  icon: 'BadgeCheck',
  field: 'is_active',
  selection: 'single',
  valueMapper: (user: any) => user?.is_active ? 'active' : 'inactive'
})

const profileFilterRef = filterFactory.createProviderFilter({
  key: 'perfil',
  providerKey: 'user_profile',
  label: t('users.filters.profile'),
  icon: 'Users',
  field: 'role',
  searchable: true,
  searchPlaceholder: t('users.filters.searchProfiles'),
  selection: 'multiple'
})

const createdAtFilter = filterFactory.createPeriodFilter({
  key: 'criado_em',
  label: t('users.filters.createdAt'),
  title: t('users.filters.createdPeriod'),
  icon: 'Calendar'
})

const accessTimeFilter = filterFactory.createTimeRangeFilter({
  key: 'hora_acesso',
  label: t('users.filters.accessTime'),
  title: t('users.filters.accessTimeRange'),
  icon: 'Clock'
})

const userFilterCategories = computed(() => [
  statusFilterRef.value,
  profileFilterRef.value,
  createdAtFilter,
  accessTimeFilter
])

const syncing = ref(false)
const store = useUsersCatalog(pinia)
const { records } = storeToRefs(store)
const { meta } = useFilteredPagedList(records, { businessIdRef: businessId, searchRef: search, pageRef: page, perPageRef: pageSize, matchFn: userMatches as any, scopeFn: ((arr, bid) => scopeByBusiness(arr, bid)) as any })
const { pages, lastSyncLabel, onSyncNow } = useEntityIndex(businessId, store, usersKeys, resyncStale, { searchRef: search, pageRef: page, pageSizeRef: pageSize, filtersRef: filters })

const { filterCounts } = useFilterCounts({
  search,
  filters,
  records,
  businessId,
  filterCategories: userFilterCategories,
  matchFunction: userMatches,
  summaryKeyGenerator: (businessId, params) => keyToString(usersKeys.summary(businessId, params)),
  store,
  scopeFunction: scopeByBusiness
})

const handleEditUser = (user: User) => {
  // Atualiza editingEntity local (para v-model)
  editingEntity.value = user
  // Abre o modal (que vai atualizar o editingEntity global via useModal)
  entityIndexPageRef.value?.openEditModal(user)
}

const removeMutation = useRemoveUser()

const handleDeleteUser = async (user: User) => {
  const id = Number(user?.id ?? 0)
  if (!id) {
    return
  }

  try {
    await removeMutation.mutateAsync(id)
    // A mutation já atualiza o catálogo automaticamente
    // Refetch para garantir dados atualizados
    await resyncStale(businessId.value, { searchRef: search, pageRef: page, pageSizeRef: pageSize, filtersRef: filters })
  } catch (error) {
    // As notificações de erro já são tratadas no onError do mutation
    console.error('Erro ao excluir usuário:', error)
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
