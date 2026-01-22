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
import ListBusinessUnits from '@modules/business_units/ui/ListBusinessUnits.vue'
import { ref, computed } from 'vue'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { autoModules } from '@modules/auto/entities'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import { useEntityPage } from '@common/lists/useEntityPage'
import { keyToString } from '@utils/keys'
const { t } = useI18n()

const syncing = ref(false)

const auth = useAuthStore(pinia)
const { businessId } = storeToRefs(auth)
const store = autoModules.business_units.useCatalog(pinia)
const keys = autoModules.business_units.keys
const queries = autoModules.business_units.queries
const filterCategories = computed(() => [])
const {
  search,
  page,
  pageSize,
  filters,
  pages,
  lastSyncLabel,
  onSyncNow
} = useEntityPage({
  store,
  keys,
  resyncFn: queries.resyncStale,
  matchFn: (e, term) => {
    const t = String(term || '').toLowerCase()
    return [e.name, e.email, e.phone, e.address].some(v => String(v || '').toLowerCase().includes(t))
  },
  scopeFn: (arr, bid) => (bid ? arr.filter(e => (e?.business_id == null || e?.business_id === bid)) : arr),
  filterCategories,
  keyToString,
  businessIdRef: businessId
})
</script>
