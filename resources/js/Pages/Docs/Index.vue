<template>
  <EntityIndexPage
    ref="entityIndexPageRef"
    title-icon="FileText"
    :title="t('docs.title')"
    :subtitle="t('docs.subtitle')"
    :title-page="t('docs.title')"
    :subtitle-page="t('docs.subtitle')"
    :pages="pages"
    :lastSyncLabel="lastSyncLabel"
    :lastSyncText="t('common.lastSync')"
    :syncing="syncing"
    :onSyncNow="onSyncNow"
    :searchPlaceholder="t('docs.searchPlaceholder')"
    v-model:search="search"
    v-model:page="page"
    v-model:pageSize="pageSize"
    v-model:filters="filters"
    v-model:editingEntity="editingEntity"
    :formComponent="DocForm"
    :formModalTitle="t('docs.createTitle')"
    :formModalSubtitle="t('docs.createTitle')"
    :formModalEditTitle="t('docs.editTitle')"
    :formModalEditSubtitle="t('docs.editTitle')"
    :createButtonLabel="t('docs.newDoc')"
  >
    <template #pre-body-content>
      <StatCard class="col-span-12 md:col-span-3" title="Total de Docs" delta-sufix=" usuários inativos" :value="20" :delta="0" icon="CircleDollarSign" variant="sky" variantStyle="soft" />
      <StatCard class="col-span-12 md:col-span-3" title="Top Recentes" delta-sufix=" usuários inativos" :value="3" :delta="0" icon="CircleDollarSign" variant="sky" variantStyle="soft" />
      <StatCard class="col-span-12 md:col-span-3" title="Top Autor" delta-sufix=" usuários inativos" :value="5" :delta="0" icon="CircleDollarSign" variant="sky" variantStyle="soft" />
      <StatCard class="col-span-12 md:col-span-3" title="Top Revisor" delta-sufix=" usuários inativos" :value="15" :delta="0" icon="CircleDollarSign" variant="sky" variantStyle="soft" />
    </template>
    <template #default="{ search, searchLive, page, per_page, filters }">
      <ListDocs
        class="card-lg"
        :businessId="businessId"
        :search="search"
        :searchLive="searchLive"
        :page="page"
        :per_page="per_page"
        :filters="filters"
        :onCreate="() => entityIndexPageRef?.openFormModal()"
        @edit-click="handleEditDoc"
        @delete-click="handleDeleteDoc"
      />
    </template>
  </EntityIndexPage>
</template>

<script setup lang="ts">
import EntityIndexPage from '@components/pages/EntityIndexPage.vue'
import StatCard        from '@components/ui/StatCard.vue'
import ListDocs from '@modules/docs/ui/ListDocs.vue'
import DocForm from '@modules/docs/ui/DocForm.vue'
import { ref, computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { router } from '@inertiajs/vue3'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { useDocsCatalog } from '@modules/docs/catalog/docs.store'
import { storeToRefs } from 'pinia'
import { useFilteredPagedList } from '@common/lists/useFilteredPagedList'
import { useEntityIndex } from '@common/lists/useEntityIndex'
import { docsKeys } from '@modules/docs/data/keys'
import { resyncStaleDocs } from '@modules/docs/data/queries'
import type { Doc } from '@modules/docs/domain/model'

const { t } = useI18n()

const search = ref('')
const page = ref(1)
const pageSize = ref(10)
const filters = ref({})
const editingEntity = ref<Doc | null>(null)
const entityIndexPageRef = ref<InstanceType<typeof EntityIndexPage> | null>(null)

const auth = useAuthStore(pinia)
const { businessId } = storeToRefs(auth)

const syncing = ref(false)
const store = useDocsCatalog(pinia)
const { records } = storeToRefs(store)

// Simple scope function for docs
const scopeByBusiness = (arr: Doc[], bid: number) => {
  return arr.filter((doc) => {
    if (doc.is_global) {
      return true
    }
    return doc.business_id === bid
  })
}

// Simple match function for docs
const docMatches = (doc: Doc, search: string) => {
  if (!search) {
    return true
  }
  const s = search.toLowerCase()
  return (
    doc.title?.toLowerCase().includes(s) ||
    doc.content?.toLowerCase().includes(s) ||
    doc.excerpt?.toLowerCase().includes(s)
  )
}

const { meta } = useFilteredPagedList(records, {
  businessIdRef: businessId,
  searchRef: search,
  pageRef: page,
  perPageRef: pageSize,
  matchFn: docMatches as any,
  scopeFn: scopeByBusiness as any
})

const { pages, lastSyncLabel, onSyncNow } = useEntityIndex(
  businessId,
  store,
  docsKeys,
  resyncStaleDocs,
  { searchRef: search, pageRef: page, pageSizeRef: pageSize, filtersRef: filters }
)

const handleEditDoc = (doc: Doc) => {
  editingEntity.value = doc
  entityIndexPageRef.value?.openEditModal(doc)
}

const handleDeleteDoc = (doc: Doc) => {
  if (confirm('Tem certeza que deseja excluir este documento?')) {
    router.delete(`/docs/${doc.id}`, {
      onSuccess: () => {
        // Refresh the list
        onSyncNow()
      },
      onError: () => {
        alert('Erro ao excluir documento')
      }
    })
  }
}
</script>

