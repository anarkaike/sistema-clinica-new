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
import CreateUpdateButton from '@components/ui/buttons/CreateUpdateButton.vue'
import FiltersButton from '@components/ui/buttons/FiltersButton'
import Card from '@components/ui/Card.vue'
import ListUsers from '../../../modules/users/ui/ListUsers.vue'

import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useAuthStore } from '../../../stores/auth'
import { pinia } from '../../../stores'
import { useUsersCatalog } from '../../../modules/users/catalog/users.store'
import { storeToRefs } from 'pinia'
import { useFilteredPagedList } from '../../../common/lists/useFilteredPagedList'
import { useEntityIndex } from '../../../common/lists/useEntityIndex'
import { userMatches, scopeByBusiness } from '../../../modules/users/utils/filter'
import { usersKeys, keyToString } from '../../../modules/users/data/keys'
import { resyncStale } from '../../../modules/users/data/queries'
import { useUserStatusOptions } from '../../../modules/users/data/lookups'
import UserForm from '@/modules/auth/ui/UserForm.vue'
import { useFilterCounts } from '@/composables/useFilterCounts'
import type { User } from '../../../modules/users/domain/model'

const { t } = useI18n()
const search = ref('')
const page = ref(1)
const pageSize = ref(5)
const filters = ref({})
const editingEntity = ref<User | null>(null)
const entityIndexPageRef = ref<InstanceType<typeof EntityIndexPage> | null>(null)

const userStatusOptions = useUserStatusOptions('value')


const userFilterCategories = computed(() => ([
  // FILTRO DE STATUS
  {
    key:'status', icon:'BadgeCheck', label: t('users.filters.status'), type:'options', selection:'single',
    options: userStatusOptions.data?.value || []
  },

  // FILTRO DE PERFIL DE USUÁRIO
  {
    key:'perfil', icon:'Users', field:'role', label: t('users.filters.profile'), type:'options',
    searchable:true, searchPlaceholder: t('users.filters.searchProfiles'), selection:'multiple',
    options:[
      { value:'admin', label: t('users.filters.admin') },
      { value:'operador', label: t('users.filters.operator') },
      { value:'recepcao', label: t('users.filters.reception') }
    ]
  },

  // FILTRO DE DATA DE CRIAÇÃO
  {
    key:'criado_em', icon:'Calendar', label: t('users.filters.createdAt'), type:'period', title: t('users.filters.createdPeriod')
  },

  // FILTRO DE HORA DE ACESSO
  {
    key:'hora_acesso', icon:'Clock', label: t('users.filters.accessTime'), type:'time_range', title: t('users.filters.accessTimeRange')
  }
]))

const syncing = ref(false)

const auth = useAuthStore(pinia)
const businessId = computed(() => Number(auth?.user?.business_id || 0))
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
  editingEntity.value = user
  entityIndexPageRef.value?.openEditModal(user)
}

const handleDeleteUser = (user: User) => {
  // TODO: Implementar lógica de exclusão
  console.log('Delete user:', user)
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
