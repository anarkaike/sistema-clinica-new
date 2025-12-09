<template>
  <AppShell>
    <div class="space-y-4">
      <PageHeader title="Usuários" subtitle="Gerencie o cadastro e histórico dos seus usuários">
        <template #actions>
          <CreateUpdateButton label="Novo Usuário" icon="Plus" @click="onCreateUser" />
          <GlobalButton :disabled="syncing" @click="onSyncNow" label="Sincronizar" icon="RefreshCcw" />
        </template>
      </PageHeader>

      <Card>
        <div class="flex items-center gap-2">
          <div class="flex-1 h-11 rounded-xl bg-white border border-neutral-200 shadow-sm px-4 text-sm flex items-center gap-2">
            <Search class="w-4 h-4 text-neutral-500" />
            <input v-model="searchInput" class="flex-1 bg-transparent outline-none placeholder:text-neutral-500" placeholder="Buscar usuários por nome, email ou telefone..." />
          </div>
          <FiltersButton :categories="userFilterCategories" v-model:modelValue="filters" :persistInUrl="true" paramPrefix="uf" :counts="filterCounts" />
        </div>

        <ListUsers :businessId="businessId" :search="search" :searchLive="searchInput" :page="page" :per_page="pageSize" :filters="filters" />

        <PaginationBar v-model:page="page" v-model:pageSize="pageSize" :pages="pages">
          <template #extra>
            <span class="text-xs text-neutral-500">Última sync: {{ lastSyncLabel }}</span>
          </template>
        </PaginationBar>
      </Card>

    </div>
  </AppShell>
</template>

<script setup>
import AppShell from '@components/layout/AppShell.vue'
import PageHeader from '@components/layout/PageHeader.vue'
import CreateUpdateButton from '@components/ui/buttons/CreateUpdateButton.vue'
import ListUsers from '../../modules/users/ui/ListUsers.vue'
import PaginationBar from '@components/ui/PaginationBar.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import FiltersButton from '@components/ui/buttons/FiltersButton'
import Card from '@components/ui/Card.vue'

import { ref, computed, watchEffect, watch } from 'vue'
import { useDebounceFn } from '../../common/utils/debounce'
import dayjs from 'dayjs'
import { Search } from 'lucide-vue-next'
import { useAuthStore } from '../../stores/auth'
import { pinia } from '../../stores'
import { useUsersCatalog } from '../../modules/users/catalog/users.store'
import { storeToRefs } from 'pinia'
import { useFilteredPagedList } from '../../common/lists/useFilteredPagedList'
import { computePages } from '../../common/lists/pagination'
import { formatLastSync } from '../../common/lists/lastSync'
import { userMatches, scopeByBusiness } from '../../modules/users/utils/filter'
import { usersKeys } from '../../modules/users/data/keys'
import { resyncStale } from '../../modules/users/data/queries'

const search = ref('')
const searchInput = ref('')
const updateSearch = useDebounceFn((val) => { search.value = val; page.value = 1 }, 1000)
watch(searchInput, (val) => { updateSearch(val) })
const page = ref(1)
const pageSize = ref(5)
const onCreateUser = () => {}
const filters = ref({})
watch([page, filters], () => { updateSearch.cancel() })
const userFilterCategories = [
  { key:'status', label:'Status', icon:'BadgeCheck', type:'options', selection:'single', options:[
    { value:'ativo', label:'Ativo' },
    { value:'inativo', label:'Inativo' }
  ] },
  { key:'perfil', field:'role', label:'Perfil', icon:'Users', type:'options', selection:'multiple', searchable:true, searchPlaceholder:'Buscar perfis...', options:[
    { value:'admin', label:'Administrador' },
    { value:'operador', label:'Operador' },
    { value:'recepcao', label:'Recepção' }
  ] },
  { key:'criado_em', label:'Criado em', icon:'Calendar', type:'period', title:'Período de criação' },
  { key:'hora_acesso', label:'Hora de acesso', icon:'Clock', type:'time_range', title:'Intervalo de hora de acesso' }
]

const syncing = ref(false)

const auth = useAuthStore(pinia)
const businessId = computed(() => auth?.user?.business_id || 0)
const store = useUsersCatalog(pinia)
const { records } = storeToRefs(store)
const { meta } = useFilteredPagedList(records, { businessIdRef: businessId, searchRef: searchInput, pageRef: page, perPageRef: pageSize, matchFn: userMatches, scopeFn: (arr, bid) => scopeByBusiness(arr, bid) })
const pages = computed(() => {
  const sumKey = usersKeys.summary(businessId.value, { search: search.value, filters: filters.value })
  const summary = store.getSummary(sumKey)
  const totalServer = summary?.meta?.total
  const totalLocal = meta.value.total || 0
  const total = totalServer ?? totalLocal
  return computePages(total, pageSize.value)
})
const lastSyncLabel = computed(() => {
  const key = usersKeys.list(businessId.value, { search: search.value, page: page.value, per_page: pageSize.value, filters: filters.value })
  const idx = store.getIndex(key)
  if (idx?.meta?.lastSyncAt) return formatLastSync(idx?.meta)
  const sumKey = usersKeys.summary(businessId.value, { search: search.value, filters: filters.value })
  const summary = store.getSummary(sumKey)
  const meta = summary?.meta?.serverTime ? { lastSyncAt: summary.meta.serverTime } : undefined
  return formatLastSync(meta)
})


watchEffect(() => {
  const b = businessId.value
  if (!b) return
  resyncStale(b, { search: search.value, page: page.value, per_page: pageSize.value, filters: filters.value })
})

const filterCounts = computed(() => {
  const sumKey = usersKeys.summary(businessId.value, { search: search.value, filters: filters.value })
  const summary = store.getSummary(sumKey)
  const fromSummary = summary?.counts
  if (fromSummary && typeof fromSummary === 'object') return fromSummary
  const all = Array.from(records.value.values())
  const scoped = scopeByBusiness(all, businessId.value)
  const filtered = searchInput.value ? scoped.filter(u => userMatches(u, searchInput.value)) : scoped
  const result: Record<string, Record<string, number>> = {}
  userFilterCategories.forEach(cat => {
    if (cat.type !== 'options') return
    const field = (cat as any).field || cat.key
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

async function onSyncNow(){
  const b = businessId.value
  if (!b || syncing.value) return
  syncing.value = true
  try {
    await resyncStale(b, { search: search.value, page: page.value, per_page: pageSize.value, filters: filters.value })
  } finally {
    syncing.value = false
  }
}
</script>
