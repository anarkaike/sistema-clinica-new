<template>
  <EntityIndexPage
    :title="t('menu.settings')"
    :subtitle="t('menu.settings')"
    :pages="pages"
    :lastSyncLabel="t('common.lastSync')"
    :lastSyncText="t('common.lastSync')"
    :syncing="syncing"
    :onSyncNow="onSyncNow"
    :searchPlaceholder="t('filters.searchPlaceholder')"
    v-model:search="search"
    v-model:page="page"
    v-model:pageSize="pageSize"
    v-model:filters="filters"
  >
    <template #default="{ search, searchLive, page, per_page, filters }">
      <ListBusinessUnits :businessId="businessId" :search="search" :searchLive="searchLive" :page="page" :per_page="per_page" :filters="filters" />
    </template>
  </EntityIndexPage>
</template>

<script setup>
import EntityIndexPage from '@components/pages/EntityIndexPage.vue'
import ListBusinessUnits from '../../modules/business_units/ui/ListBusinessUnits.vue'
import { ref, computed } from 'vue'
import { useAuthStore } from '../../stores/auth'
import { pinia } from '../../stores'
import { autoModules } from '../../modules/auto/entities'
import { storeToRefs } from 'pinia'
import { useFilteredPagedList } from '../../common/lists/useFilteredPagedList'
import { useEntityIndex } from '../../common/lists/useEntityIndex'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const search = ref('')
const page = ref(1)
const pageSize = ref(10)
const filters = ref({})
const syncing = ref(false)

const auth = useAuthStore(pinia)
const businessId = computed(() => Number(auth?.user?.business_id || 0))
const store = autoModules.business_units.useCatalog(pinia)
const { records } = storeToRefs(store)
const { meta } = useFilteredPagedList(records, { businessIdRef: businessId, searchRef: search, pageRef: page, perPageRef: pageSize, matchFn: (e, term) => {
  const t = String(term || '').toLowerCase()
  return [e.name, e.email, e.phone, e.address].some(v => String(v || '').toLowerCase().includes(t))
}, scopeFn: (arr, bid) => (bid ? arr.filter(e => (e?.business_id == null || e?.business_id === bid)) : arr) })

const keys = autoModules.business_units.keys
const queries = autoModules.business_units.queries
const { pages, lastSyncLabel, onSyncNow } = useEntityIndex(businessId, store, keys, queries.resyncStale, { searchRef: search, pageRef: page, pageSizeRef: pageSize, filtersRef: filters })
</script>
