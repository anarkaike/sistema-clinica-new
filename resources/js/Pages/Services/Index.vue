<template>
  <AppShell>
    <div class="space-y-4">
      <PageHeader :title="t('services.title')" :subtitle="t('services.subtitle')">
        <template #actions>
          <CreateUpdateButton :label="t('services.newService')" icon="Plus" />
          <GlobalButton :label="t('common.sync')" icon="RefreshCcw" />
        </template>
      </PageHeader>

      <Card>
        <div class="flex items-center gap-2">
          <div class="flex-1 h-11 rounded-xl bg-white border border-neutral-200 shadow-sm px-4 text-sm flex items-center gap-2">
            <Search class="w-4 h-4 text-neutral-500" />
            <input v-model="searchInput" class="flex-1 bg-transparent outline-none placeholder:text-neutral-500" :placeholder="t('services.searchPlaceholder')" />
          </div>
          <FiltersButton :categories="serviceFilterCategories" v-model:modelValue="filters" :persistInUrl="true" paramPrefix="sf" />
        </div>

        <ListServices :businessId="businessId" :search="search" :searchLive="searchInput" :page="page" :per_page="pageSize" :filters="filters" />

        <PaginationBar v-model:page="page" v-model:pageSize="pageSize" :pages="pages">
          <template #extra>
            <span class="text-xs text-neutral-500">{{ t('common.lastSync') }}: {{ lastSyncLabel }}</span>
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
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import FiltersButton from '@components/ui/buttons/FiltersButton'
import Card from '@components/ui/Card.vue'
import PaginationBar from '@components/ui/PaginationBar.vue'
import ListServices from '../../modules/services/ui/ListServices.vue'

import { ref, computed, watch } from 'vue'
import { useDebounceFn } from '../../common/utils/debounce'
import { Search } from 'lucide-vue-next'
import { pinia } from '../../stores'
import { useAuthStore } from '../../stores/auth'
import { useServicesCatalog } from '../../modules/services/catalog/services.store'
import { storeToRefs } from 'pinia'
import { useFilteredPagedList } from '../../common/lists/useFilteredPagedList'
import { computePages } from '../../common/lists/pagination'
import { formatLastSync } from '../../common/lists/lastSync'
import { serviceMatches, scopeByBusiness } from '../../modules/services/utils/filter'
import { servicesKeys } from '../../modules/services/data/keys'
import { resyncStaleServices } from '../../modules/services/data/queries'
import { useServiceStatusOptions } from '../../modules/services/data/lookups'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const search = ref('')
const searchInput = ref('')
const updateSearch = useDebounceFn((val) => { search.value = val; page.value = 1 }, 1000)
watch(searchInput, (val) => { updateSearch(val) })
const page = ref(1)
const pageSize = ref(10)
const filters = ref({})
const syncing = ref(false)
watch([page, filters], () => { updateSearch.cancel() })

const auth = useAuthStore(pinia)
const businessId = computed(() => auth?.user?.business_id || 0)
const store = useServicesCatalog(pinia)
const { records } = storeToRefs(store)
const { meta } = useFilteredPagedList(records, { businessIdRef: businessId, searchRef: searchInput, pageRef: page, perPageRef: pageSize, matchFn: serviceMatches, scopeFn: (arr, bid) => scopeByBusiness(arr, bid) })

const pages = computed(() => {
  const sumKey = servicesKeys.summary(businessId.value, { search: search.value, filters: filters.value })
  const summary = store.getSummary(sumKey)
  const totalServer = summary?.meta?.total
  const totalLocal = meta.value.total || 0
  const total = totalServer ?? totalLocal
  return computePages(total, pageSize.value)
})

const lastSyncLabel = computed(() => {
  const key = servicesKeys.list(businessId.value, { search: search.value, page: page.value, per_page: pageSize.value, filters: filters.value })
  const idx = store.getIndex(key)
  if (idx?.meta?.lastSyncAt) return formatLastSync(idx?.meta)
  const sumKey = servicesKeys.summary(businessId.value, { search: search.value, filters: filters.value })
  const summary = store.getSummary(sumKey)
  const meta = summary?.meta?.serverTime ? { lastSyncAt: summary.meta.serverTime } : undefined
  return formatLastSync(meta)
})

watch(() => businessId.value, (b) => {
  if (b) resyncStaleServices(b, { search: search.value, page: page.value, per_page: pageSize.value, filters: filters.value })
}, { immediate: true })

async function onSyncNow(){
  const b = businessId.value
  if (!b || syncing.value) return
  syncing.value = true
  try {
    await resyncStaleServices(b, { search: search.value, page: page.value, per_page: pageSize.value, filters: filters.value })
  } finally {
    syncing.value = false
  }
}
</script>
const serviceStatusOptions = useServiceStatusOptions('value')
const serviceFilterCategories = computed(() => ([
  { key:'status', label: t('services.status'), icon:'BadgeCheck', type:'options', selection:'single', options: serviceStatusOptions.data?.value || [] }
]))
