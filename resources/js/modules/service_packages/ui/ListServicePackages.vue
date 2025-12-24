<template>
  <div>
    <ListCard
      :items="items"
      key-field="id"
      v-model:expandedMap="expanded"
      :showEditButton="true"
      :showDeleteButton="true"
      @edit-click="editClick"
      @delete-click="deleteClick"
      :emptyState="emptyStateConfig"
    >
      <template #item="{ item: p }">
        <ListEntityItem 
          :initials="(p.name?.slice(0,2)?.toUpperCase())" 
          :title="p.name" 
          :subtitle="formatSubtitle(p)" 
        />
      </template>
      <template #item-expanded="{ item: p }">
        <ServicePackageExpandedCard :servicePackage="p" />
      </template>
      <template #empty-actions>
        <CreateUpdateButton
          :label="t('servicePackages.emptyState.actionButton')"
          icon="Plus"
          @click="handleCreate"
        />
      </template>
    </ListCard>
  </div>
</template>

<script setup>
import ListCard from '@components/lists/ListCard.vue'
import ListEntityItem from '@components/lists/ListEntityItem.vue'
import CreateUpdateButton from '@components/ui/buttons/CreateUpdateButton.vue'
import ServicePackageExpandedCard from './ServicePackageExpandedCard.vue'
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useListServicePackages } from '../data/queries'
import { useServicePackagesCatalog } from '../catalog/service_packages.store'
import { storeToRefs } from 'pinia'
import { pinia } from '@/stores'
import { useFilteredPagedList } from '@common/lists/useFilteredPagedList'
import { servicePackageMatches, scopeByBusiness } from '../utils/filter'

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
  title: t('servicePackages.emptyState.title'),
  description: t('servicePackages.emptyState.description'),
  icon: 'Package'
}))

const handleCreate = () => {
  if (props.onCreate) {
    props.onCreate()
  }
}

const expanded = ref({})
const formatSubtitle = (p) => {
  const itemsCount = p.items_count ? `${t('servicePackages.itemsLabel')}: ${p.items_count}` : null
  const price = `R$ ${(p.total_price?.toFixed?.(2) ?? p.total_price ?? '0.00')}`
  const parts = [itemsCount, price].filter(Boolean)
  return parts.join(' • ')
}

const editClick = (p) => emit('edit-click', p)
const deleteClick = (p) => emit('delete-click', p)

const params = computed(() => ({ search: props.search, page: props.page, per_page: props.per_page, filters: props.filters }))
const query = useListServicePackages(props.businessId, params)
const store = useServicePackagesCatalog(pinia)
const { records } = storeToRefs(store)
const { items } = useFilteredPagedList(records, {
  businessIdRef: computed(() => props.businessId),
  searchRef: computed(() => props.searchLive),
  pageRef: computed(() => props.page),
  perPageRef: computed(() => props.per_page),
  matchFn: servicePackageMatches,
  scopeFn: (arr, bid) => scopeByBusiness(arr, bid)
})

watch([() => props.businessId, params], () => { try { query.refetch?.() } catch {} }, { immediate: true })
</script>
