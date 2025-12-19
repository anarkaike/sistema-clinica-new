<template>
  <EntityIndexPage
    :title="t('users.title')"
    :subtitle="t('users.subtitle')"
    :titlePage="t('users.titlePage')"
    :subtitlePage="t('users.subtitlePage')"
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
    :formComponent="UserForm"
    :formModalTitle="t('users.newUser')"
    :formModalSubtitle="t('components.modals.quickRegister')"
    :createButtonLabel="t('users.newUser')"
  >
    <template #header-actions>
      <FiltersButton :categories="userFilterCategories" v-model:modelValue="filters" :persistInUrl="true" paramPrefix="uf" :counts="filterCounts" />
      <CreateUpdateButton :label="t('users.newUser')" icon="Plus" @click="onCreateUser" />
    </template>
    <template #default="{ search, searchLive, page, per_page, filters }">
      <div class="card-lg">
        <ListUsers
          :businessId="businessId" :search="search" :searchLive="searchLive" :page="page" :per_page="per_page" :filters="filters"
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
import { usersKeys } from '../../../modules/users/data/keys'
import { resyncStale } from '../../../modules/users/data/queries'
import { useUserStatusOptions } from '../../../modules/users/data/lookups'
import UserForm from '@/modules/auth/ui/UserForm.vue'

const { t } = useI18n()
const search = ref('')
const page = ref(1)
const pageSize = ref(5)
import { router } from '@inertiajs/vue3'
const onCreateUser = () => { router.visit('/users/create') }
const filters = ref({})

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
const onSyncNowVoid = () => { try { onSyncNow() } catch {} }
const { pages, lastSyncLabel, onSyncNow } = useEntityIndex(businessId, store, usersKeys, resyncStale, { searchRef: search, pageRef: page, pageSizeRef: pageSize, filtersRef: filters })

const filterCounts = computed(() => {
  const sumKey = usersKeys.summary(businessId.value, { search: search.value, filters: filters.value })
  const summary = store.getSummary(sumKey)
  const fromSummary = summary?.counts
  if (fromSummary && typeof fromSummary === 'object') return fromSummary
  const all = Array.from(records.value.values())
  const scoped = scopeByBusiness(all, businessId.value)
  const filtered = search.value ? scoped.filter(u => userMatches(u, search.value)) : scoped
  const result = {}
  ;(Array.isArray(userFilterCategories.value) ? userFilterCategories.value : []).forEach(cat => {
    if (cat.type !== 'options') return
    const field = cat.field || cat.key
    result[cat.key] = {}
    const opts = Array.isArray(cat.options) ? cat.options : []
    opts.forEach(o => { result[cat.key][o.value] = 0 })
    filtered.forEach((u: any) => {
      const val = String(u?.[field] || '').toLowerCase()
      const match = opts.find(o => String(o.value).toLowerCase() === val)
      if (match) result[cat.key][match.value] = (result[cat.key][match.value] || 0) + 1
    })
  })
  return result
})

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
