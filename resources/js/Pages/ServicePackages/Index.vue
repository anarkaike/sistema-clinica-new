<template>
  <EntityIndexPage
    :title="t('servicePackages.title')"
    :subtitle="t('servicePackages.subtitle')"
    :pages="pages"
    :lastSyncLabel="lastSyncLabel"
    :lastSyncText="t('common.lastSync')"
    :syncing="syncing"
    :onSyncNow="onSyncNow"
    :searchPlaceholder="t('servicePackages.searchPlaceholder')"
    v-model:search="search"
    v-model:page="page"
    v-model:pageSize="pageSize"
    v-model:filters="filters"
  >
    <template #default="{ search, searchLive, page, per_page, filters }">
      <ListServicePackages :businessId="businessId" :search="search" :searchLive="searchLive" :page="page" :per_page="per_page" :filters="filters" />
    </template>
  </EntityIndexPage>
</template>

<script setup lang="ts">
import EntityIndexPage from '@components/pages/EntityIndexPage.vue'
import ListServicePackages from '@modules/service_packages/ui/ListServicePackages.vue'
import { ref, computed, watch } from 'vue'
import { useDebounceFn } from '@common/utils/debounce'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { useServicePackagesCatalog } from '@modules/service_packages/catalog/service_packages.store'
import { storeToRefs } from 'pinia'
import { servicePackagesKeys, keyToString } from '@modules/service_packages/data/keys'
import { resyncStaleServicePackages } from '@modules/service_packages/data/queries'
import type { ServicePackage } from '@modules/service_packages/domain/model'
import { useI18n } from 'vue-i18n'
import { useEntityPage } from '@common/lists/useEntityPage'
const { t } = useI18n()

const syncing = ref(false)
const auth = useAuthStore(pinia)
const businessId = computed(() => Number(auth?.user?.business_id || 0))
const store = useServicePackagesCatalog(pinia)
const filterCategories = computed(() => [])
const {
  search,
  page,
  pageSize,
  filters,
  pages,
  lastSyncLabel,
  onSyncNow
} = useEntityPage<ServicePackage>({
  store,
  keys: servicePackagesKeys,
  resyncFn: resyncStaleServicePackages,
  matchFn: (e, t) => {
    const term = String(t || '').toLowerCase()
    if (!term) return true
    const name = String(e?.name || '').toLowerCase()
    const desc = String(e?.description || '').toLowerCase()
    return name.includes(term) || desc.includes(term)
  },
  scopeFn: (arr) => arr,
  filterCategories,
  keyToString,
  businessIdRef: businessId
})
</script>
