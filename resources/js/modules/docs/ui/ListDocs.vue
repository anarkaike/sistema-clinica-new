<template>
  <div>
    <ListCard
      :items="items"
      key-field="id"
      v-model:expandedMap="expanded"
      :emptyState="emptyStateConfig"
      @edit-click="(d) => $emit('edit-click', d)"
      @delete-click="(d) => $emit('delete-click', d)"
    >
      <template #item="{ item: doc }">
        <ListEntityItem
          :initials="(doc.title?.slice(0, 2)?.toUpperCase())"
          :title="doc.title"
          :subtitle="formatSubtitle(doc)"
        />
      </template>
      <template #empty-actions>
        <CreateUpdateButton
          :label="t('docs.emptyState.actionButton')"
          icon="Plus"
          @click="handleCreate"
        />
      </template>
    </ListCard>
  </div>
</template>

<script setup lang="ts">
import ListCard from '@components/lists/ListCard.vue'
import ListEntityItem from '@components/lists/ListEntityItem.vue'
import CreateUpdateButton from '@components/ui/buttons/CreateUpdateButton.vue'
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useListDocs } from '../data/queries'
import { useDocsCatalog } from '../catalog/docs.store'
import { storeToRefs } from 'pinia'
import { pinia } from '@/stores'
import { useFilteredPagedList } from '@common/lists/useFilteredPagedList'
import type { Doc } from '../domain/model'

const { t } = useI18n()

const props = defineProps({
  businessId: { type: Number, required: true },
  search: { type: String, default: '' },
  searchLive: { type: String, default: '' },
  page: { type: Number, default: 1 },
  per_page: { type: Number, default: 10 },
  filters: { type: Object, default: () => ({}) },
  onCreate: { type: Function, default: null }
})

const emit = defineEmits(['edit-click', 'delete-click'])

const emptyStateConfig = computed(() => ({
  title: t('docs.emptyState.title'),
  description: t('docs.emptyState.description'),
  icon: 'FileText'
}))

const handleCreate = () => {
  if (props.onCreate) {
    props.onCreate()
  }
}

const expanded = ref({})

const formatSubtitle = (doc: Doc) => {
  const parts = []
  if (doc.visibility_level) {
    parts.push(t(`docs.access.levels.${doc.visibility_level}`))
  }
  if (doc.owner?.name) {
    parts.push(t('common.by') + ' ' + doc.owner.name)
  }
  return parts.join(' • ') || doc.excerpt || ''
}

const params = computed(() => ({
  search: props.search,
  page: props.page,
  per_page: props.per_page,
  filters: props.filters
}))

const query = useListDocs(props.businessId, params)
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

// Usar dados da query diretamente se disponível, senão usar filtered list
const items = computed(() => {
  const result = query.data?.value
  if (result) {
    // Se result tem rows, usar rows; caso contrário, usar items ou docs
    const queryData = result.rows || result.items || result.docs || []
    if (queryData.length > 0) {
      return queryData
    }
  }
  // Fallback para filtered list
  const { items: filteredItems } = useFilteredPagedList(records, {
    businessIdRef: computed(() => props.businessId),
    searchRef: computed(() => props.searchLive),
    pageRef: computed(() => props.page),
    perPageRef: computed(() => props.per_page),
    matchFn: docMatches,
    scopeFn: scopeByBusiness
  })
  return filteredItems.value
})

watch([() => props.businessId, params], () => {
  try {
    query.refetch?.()
  } catch {}
}, { immediate: true })
</script>

