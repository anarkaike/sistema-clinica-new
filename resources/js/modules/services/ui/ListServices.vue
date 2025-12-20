<template>
  <div>
    <ListCard
      :items="items"
      key-field="id"
      v-model:expandedMap="expanded"
      @edit-click="(s) => $emit('edit-click', s)"
      @delete-click="(s) => $emit('delete-click', s)"
    >
      <template #item="{ item: s }">
        <ListEntityItem :initials="(s.name?.slice(0,2)?.toUpperCase())" :title="s.name" :subtitle="formatSubtitle(s)" />
      </template>
    </ListCard>
  </div>
</template>

<script setup>
import ListCard from '@components/lists/ListCard.vue'
import ListEntityItem from '@components/lists/ListEntityItem.vue'
import { ref, computed, watch } from 'vue'
import { useListServices } from '../data/queries'
import { useServicesCatalog } from '../catalog/services.store'
import { storeToRefs } from 'pinia'
import { pinia } from '../../../stores'
import { useFilteredPagedList } from '../../../common/lists/useFilteredPagedList'
import { serviceMatches, scopeByBusiness } from '../utils/filter'

const props = defineProps({
  businessId: { type: Number, required: true },
  search: { type: String, default: '' },
  searchLive: { type: String, default: '' },
  page: { type: Number, default: 1 },
  per_page: { type: Number, default: 10 },
  filters: { type: Object, default: () => ({}) }
})

const emit = defineEmits(['edit-click', 'delete-click'])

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
