<template>
  <div>
    <ListCard
      :items="items"
      key-field="id"
      v-model:expandedMap="expanded"
      :emptyState="emptyStateConfig"
      @edit-click="(s) => $emit('edit-click', s)"
      @delete-click="(s) => $emit('delete-click', s)"
    >
      <template #item="{ item: s }">
        <ListEntityItem :initials="(s.name?.slice(0,2)?.toUpperCase())" :title="s.name" :subtitle="formatSubtitle(s)" />
      </template>
      <template #empty-actions>
        <CreateUpdateButton
          :label="t('services.emptyState.actionButton')"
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
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useListServices } from '../data/queries'
import { useServicesCatalog } from '../catalog/services.store'
import { storeToRefs } from 'pinia'
import { pinia } from '../../../stores'
import { useFilteredPagedList } from '../../../common/lists/useFilteredPagedList'
import { serviceMatches, scopeByBusiness } from '../utils/filter'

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
  title: t('services.emptyState.title'),
  description: t('services.emptyState.description'),
  icon: 'Menu'
}))

const handleCreate = () => {
  if (props.onCreate) {
    props.onCreate()
  }
}

const expanded = ref({})
const formatSubtitle = (s) => {
  const code = s.code ? `#${s.code}` : null
  const parts = [code, s.description].filter(Boolean)
  return parts.join(' • ')
}
const params = computed(() => ({ search: props.search, page: props.page, per_page: props.per_page, filters: props.filters }))
const query = useListServices(props.businessId, params)
const store = useServicesCatalog(pinia)
const { records } = storeToRefs(store)
const { items } = useFilteredPagedList(records, {
  businessIdRef: computed(() => props.businessId),
  searchRef: computed(() => props.searchLive),
  pageRef: computed(() => props.page),
  perPageRef: computed(() => props.per_page),
  matchFn: serviceMatches,
  scopeFn: (arr, bid) => scopeByBusiness(arr, bid)
})

watch([() => props.businessId, params], () => { try { query.refetch?.() } catch {} }, { immediate: true })
</script>
