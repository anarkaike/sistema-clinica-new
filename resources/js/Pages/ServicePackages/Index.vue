<template>
  <AppShell>
    <div class="space-y-4">
      <PageHeader :title="'Pacotes de Serviço'" :subtitle="'Agrupamentos de serviços com preço total'">
        <template #actions>
          <GlobalButton :disabled="syncing" @click="onSyncNow" :label="'Sincronizar'" icon="RefreshCcw" />
        </template>
      </PageHeader>

      <Card>
        <div class="flex items-center gap-2">
          <div class="flex-1 h-11 rounded-xl bg-white border border-neutral-200 shadow-sm px-4 text-sm flex items-center gap-2">
            <Search class="w-4 h-4 text-neutral-500" />
            <input v-model="searchInput" class="flex-1 bg-transparent outline-none placeholder:text-neutral-500" placeholder="Buscar pacotes..." />
          </div>
        </div>

        <ListServicePackages :businessId="businessId" :search="search" :searchLive="searchInput" :page="page" :per_page="pageSize" :filters="filters" />

        <PaginationBar v-model:page="page" v-model:pageSize="pageSize" :pages="pages">
          <template #extra>
            <span class="text-xs text-neutral-500">Última sincronização: {{ lastSyncLabel }}</span>
          </template>
        </PaginationBar>
      </Card>
    </div>
  </AppShell>
</template>

<script setup lang="ts">
import AppShell from '@components/layout/AppShell.vue'
import PageHeader from '@components/layout/PageHeader.vue'
import PaginationBar from '@components/ui/PaginationBar.vue'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import Card from '@components/ui/Card.vue'
import ListServicePackages from '../../modules/service_packages/ui/ListServicePackages.vue'
import { ref, computed, watchEffect, watch } from 'vue'
import { useDebounceFn } from '../../common/utils/debounce'
import { Search } from 'lucide-vue-next'
import { useAuthStore } from '../../stores/auth'
import { pinia } from '../../stores'
import { useServicePackagesCatalog } from '../../modules/service_packages/catalog/service_packages.store'
import { storeToRefs } from 'pinia'
import { useFilteredPagedList } from '../../common/lists/useFilteredPagedList'
import { computePages } from '../../common/lists/pagination'
import { formatLastSync } from '../../common/lists/lastSync'
import { servicePackagesKeys } from '../../modules/service_packages/data/keys'
import { resyncStaleServicePackages } from '../../modules/service_packages/data/queries'

const search = ref('')
const searchInput = ref('')
const updateSearch = useDebounceFn((val) => { search.value = val; page.value = 1 }, 1000)
watch(searchInput, (val) => { updateSearch(val) })
const page = ref(1)
const pageSize = ref(10)
const filters = ref({})
watch([page, filters], () => { updateSearch.cancel() })

const syncing = ref(false)
const auth = useAuthStore(pinia)
const businessId = computed(() => auth?.user?.business_id || 0)
const store = useServicePackagesCatalog(pinia)
const { records } = storeToRefs(store)
const { meta } = useFilteredPagedList(records, { businessIdRef: businessId, searchRef: searchInput, pageRef: page, perPageRef: pageSize, matchFn: (e, t) => {
  const term = String(t || '').toLowerCase(); if (!term) return true
  const name = String(e?.name || '').toLowerCase()
  const desc = String(e?.description || '').toLowerCase()
  return name.includes(term) || desc.includes(term)
}, scopeFn: (arr) => arr })
const pages = computed(() => {
  const sumKey = servicePackagesKeys.summary(businessId.value, { search: search.value, filters: filters.value })
  const summary = store.getSummary(sumKey)
  const totalServer = summary?.meta?.total
  const totalLocal = meta.value.total || 0
  const total = totalServer ?? totalLocal
  return computePages(total, pageSize.value)
})
const lastSyncLabel = computed(() => {
  const key = servicePackagesKeys.list(businessId.value, { search: search.value, page: page.value, per_page: pageSize.value, filters: filters.value })
  const idx = store.getIndex(key)
  if (idx?.meta?.lastSyncAt) return formatLastSync(idx?.meta)
  const sumKey = servicePackagesKeys.summary(businessId.value, { search: search.value, filters: filters.value })
  const summary = store.getSummary(sumKey)
  const meta = summary?.meta?.serverTime ? { lastSyncAt: summary.meta.serverTime } : undefined
  return formatLastSync(meta)
})

watchEffect(() => {
  const b = businessId.value
  if (!b) return
  resyncStaleServicePackages(b, { search: search.value, page: page.value, per_page: pageSize.value, filters: filters.value })
})

async function onSyncNow(){
  const b = businessId.value
  if (!b || syncing.value) return
  syncing.value = true
  try {
    await resyncStaleServicePackages(b, { search: search.value, page: page.value, per_page: pageSize.value, filters: filters.value })
  } finally {
    syncing.value = false
  }
}
</script>
