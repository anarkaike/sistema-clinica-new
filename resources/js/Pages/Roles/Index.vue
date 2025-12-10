<template>
  <AppShell>
    <div class="space-y-4">
      <PageHeader :title="'Perfis'" :subtitle="'Gerencie perfis de acesso'">
        <template #actions>
          <CreateUpdateButton :label="'Novo Perfil'" icon="Plus" @click="onCreateRole" />
          <GlobalButton :disabled="syncing" @click="onSyncNow" :label="'Sincronizar'" icon="RefreshCcw" />
        </template>
      </PageHeader>

      <Card>
        <div class="flex items-center gap-2">
          <div class="flex-1 h-11 rounded-xl bg-white border border-neutral-200 shadow-sm px-4 text-sm flex items-center gap-2">
            <Search class="w-4 h-4 text-neutral-500" />
            <input v-model="searchInput" class="flex-1 bg-transparent outline-none placeholder:text-neutral-500" placeholder="Buscar perfis..." />
          </div>
        </div>

        <ListRoles :businessId="businessId" :search="search" :searchLive="searchInput" :page="page" :per_page="pageSize" :filters="filters" />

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
import CreateUpdateButton from '@components/ui/buttons/CreateUpdateButton.vue'
import Card from '@components/ui/Card.vue'
import ListRoles from '../../modules/roles/ui/ListRoles.vue'
import { ref, computed, watchEffect, watch } from 'vue'
import { useDebounceFn } from '../../common/utils/debounce'
import { Search } from 'lucide-vue-next'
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
const store = useRolesCatalog(pinia)
const { records } = storeToRefs(store)
const { meta } = useFilteredPagedList(records, { businessIdRef: businessId, searchRef: searchInput, pageRef: page, perPageRef: pageSize, matchFn: roleMatches, scopeFn: (arr) => scopeGlobal(arr, 0) })
const { pages, lastSyncLabel, onSyncNow } = useEntityIndex(businessId, store, rolesKeys, resyncStaleRoles, { searchRef: search, pageRef: page, pageSizeRef: pageSize, filtersRef: filters })

// onSyncNow provided by useEntityIndex

function onCreateRole(){
  router.visit('/roles/create')
}
</script>
