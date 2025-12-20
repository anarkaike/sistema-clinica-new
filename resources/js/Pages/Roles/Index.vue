<template>
  <EntityIndexPage
    :title="t('roles.title')"
    :subtitle="t('roles.subtitle')"
    :pages="pages"
    :lastSyncLabel="lastSyncLabel"
    :lastSyncText="t('common.lastSync')"
    :syncing="syncing"
    :onSyncNow="onSyncNow"
    :searchPlaceholder="t('roles.searchPlaceholder')"
    v-model:search="search"
    v-model:page="page"
    v-model:pageSize="pageSize"
    v-model:filters="filters"
  >
    <template #header-actions>
      <CreateUpdateButton :label="t('roles.newRole')" icon="Plus" @click="onCreateRole" />
    </template>
    <template #default="{ search, searchLive, page, per_page, filters }">
      <ListRoles :businessId="businessId" :search="search" :searchLive="searchLive" :page="page" :per_page="per_page" :filters="filters" />
    </template>
  </EntityIndexPage>
</template>

<script setup lang="ts">
import EntityIndexPage from '@components/pages/EntityIndexPage.vue'
import CreateUpdateButton from '@components/ui/buttons/CreateUpdateButton.vue'
import ListRoles from '../../modules/roles/ui/ListRoles.vue'
import { ref, computed } from 'vue'
import { useDebounceFn } from '../../common/utils/debounce'
import { useAuthStore } from '../../stores/auth'
import { pinia } from '../../stores'
import { useRolesCatalog } from '../../modules/roles/catalog/roles.store'
import { storeToRefs } from 'pinia'
import { useFilteredPagedList } from '../../common/lists/useFilteredPagedList'
import { useEntityIndex } from '../../common/lists/useEntityIndex'
import { roleMatches, scopeGlobal } from '../../modules/roles/utils/filter'
import { rolesKeys } from '../../modules/roles/data/keys'
import { resyncStaleRoles } from '../../modules/roles/data/queries'
import { router } from '@inertiajs/vue3'
import { useI18n } from 'vue-i18n'

const { t } = useI18n()
const search = ref('')
const page = ref(1)
const pageSize = ref(10)
const filters = ref({})

const syncing = ref(false)
const auth = useAuthStore(pinia)
const businessId = computed(() => Number(auth?.user?.business_id || 0))
const store = useRolesCatalog(pinia)
const { records } = storeToRefs(store)
const { meta } = useFilteredPagedList(records, { businessIdRef: businessId, searchRef: search, pageRef: page, perPageRef: pageSize, matchFn: roleMatches as any, scopeFn: ((arr) => scopeGlobal(arr, 0)) as any })
const { pages, lastSyncLabel, onSyncNow } = useEntityIndex(businessId, store, rolesKeys, resyncStaleRoles, { searchRef: search, pageRef: page, pageSizeRef: pageSize, filtersRef: filters })

// onSyncNow provided by useEntityIndex

function onCreateRole(){
  router.visit('/roles/create')
}
</script>
