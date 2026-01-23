<template>
  <EntityIndexPage
    :title="t('users.title')"
    :subtitle="t('users.subtitle')"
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
  >
    <template #header-actions>
      <CreateUpdateButton :label="t('users.newUser')" icon="Plus" @click="onCreateUser" />
    </template>
    <template #pre-body-content>
      <FiltersButton :categories="userFilterCategories" v-model:modelValue="filters" :persistInUrl="true" paramPrefix="uf" :counts="mergedFilterCounts" />
    </template>
    <template #default="{ search, searchLive, page, per_page, filters }">
      <ListUsers :businessId="businessId" :search="search" :searchLive="searchLive" :page="page" :per_page="per_page" :filters="filters" @update:meta="listMeta = $event" />
    </template>
  </EntityIndexPage>
</template>

<script setup lang="ts">
import EntityIndexPage from '@components/pages/EntityIndexPage.vue'
import CreateUpdateButton from '@components/ui/buttons/CreateUpdateButton.vue'
import FiltersButton from '@components/ui/buttons/FiltersButton'
import ListUsers from '@modules/users/ui/ListUsers.vue'

import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useDebounceFn } from '@common/utils/debounce'
import dayjs from 'dayjs'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { useUsersCatalog } from '@modules/users/catalog/users.store'
import { userMatches, scopeByBusiness } from '@modules/users/utils/filter'
import { usersKeys, keyToString } from '@modules/users/data/keys'
import { resyncStale } from '@modules/users/data/queries'
import { useUserStatusOptions } from '@modules/users/data/lookups'
import { useEntityPage } from '@common/lists/useEntityPage'

const { t } = useI18n()
import { router } from '@inertiajs/vue3'
const onCreateUser = () => { router.visit('/users/create') }
const userStatusOptions = useUserStatusOptions('value')
const userFilterCategories = computed(() => ([
  { 
    key:'status', 
    field:'status',
    label: t('users.filters.status'), 
    icon:'BadgeCheck', 
    type:'options', 
    selection:'multiple', 
    options: userStatusOptions.data?.value || [],
    // Usa membership.status com fallback para is_active
    valueMapper: (user: any) => {
      if (user?.membership?.status) return user.membership.status
      if (user?.is_active === true) return 'active'
      if (user?.is_active === false) return 'inactive'
      return 'active'
    }
  },
  { key:'perfil', field:'role', label: t('users.filters.profile'), icon:'Users', type:'options', selection:'multiple', searchable:true, searchPlaceholder: t('users.filters.searchProfiles'), options:[
    { value:'admin', label: t('users.filters.admin') },
    { value:'operador', label: t('users.filters.operator') },
    { value:'recepcao', label: t('users.filters.reception') }
  ] },
  { key:'criado_em', label: t('users.filters.createdAt'), icon:'Calendar', type:'period', title: t('users.filters.createdPeriod') },
  { key:'hora_acesso', label: t('users.filters.accessTime'), icon:'Clock', type:'time_range', title: t('users.filters.accessTimeRange') }
]))

const syncing = ref(false)

const auth = useAuthStore(pinia)
const businessId = computed(() => auth.businessId)
const store = useUsersCatalog(pinia)

// Meta vindo do ListUsers (com total filtrado)
const listMeta = ref({ total: 0, per_page: 5, total_pages: 1, counts: {} })

const {
  search,
  page,
  pageSize,
  filters,
  pages: pagesFromServer,
  lastSyncLabel,
  onSyncNow,
  filterCounts
} = useEntityPage({
  store,
  keys: usersKeys,
  resyncFn: resyncStale,
  matchFn: userMatches,
  scopeFn: scopeByBusiness,
  filterCategories: userFilterCategories,
  keyToString,
  businessIdRef: businessId
})

const mergedFilterCounts = computed(() => {
  const server = listMeta.value?.counts || {}
  const local = filterCounts.value || {}
  
  if (Object.keys(server).length > 0) {
    // Faz merge. Server tem prioridade para chaves que existem nele.
    // Ex: server = { status: { active: 10 } }
    // local = { status: { active: 0 } }
    
    // Mescla recursiva simples ou spread.
    // Como os filtros são categorias chave-valor, spread top-level funciona.
    return {
      ...local,
      ...server
    }
  }
  
  return local
})

// Usa pages do meta filtrado se disponível, senão usa do servidor
const pages = computed(() => listMeta.value?.total_pages || pagesFromServer.value)

</script>
