<template>
  <div>
    <ListCard :items="items" key-field="id" v-model:expandedMap="expanded">
      <template #item="{ item: u }">
        <ListEntityItem :initials="(u.name?.slice(0,2)?.toUpperCase())" :title="u.name" :subtitle="formatSubtitle(u)" />
      </template>
    </ListCard>
  </div>
</template>

<script setup>
import ListCard from '@components/lists/ListCard.vue'
import ListEntityItem from '@components/lists/ListEntityItem.vue'
import { ref, computed, watch } from 'vue'
import { useListBusinessUnits } from '../data/queries'
import { useBusinessUnitsCatalog } from '../catalog/business_units.store'
import { storeToRefs } from 'pinia'
import { pinia } from '@/stores'
import { useFilteredPagedList } from '@common/lists/useFilteredPagedList'
import { businessUnitMatches, scopeByBusiness } from '../utils/filter'
import { router } from '@inertiajs/vue3'

const props = defineProps({
  businessId: { type: Number, required: true },
  search: { type: String, default: '' },
  searchLive: { type: String, default: '' },
  page: { type: Number, default: 1 },
  per_page: { type: Number, default: 10 },
  filters: { type: Object, default: () => ({}) }
})

const expanded = ref({})

function formatSubtitle(u) {
  const parts = [u.email, u.phone, u.address].filter(Boolean)
  return parts.join(' • ')
}

const params = computed(() => ({ search: props.search, page: props.page, per_page: props.per_page, filters: props.filters }))
const query = useListBusinessUnits(props.businessId, params)
const store = useBusinessUnitsCatalog(pinia)
const { records } = storeToRefs(store)
const { items } = useFilteredPagedList(records, {
  businessIdRef: computed(() => props.businessId),
  searchRef: computed(() => props.searchLive),
  pageRef: computed(() => props.page),
  perPageRef: computed(() => props.per_page),
  matchFn: businessUnitMatches,
  scopeFn: (arr, bid) => scopeByBusiness(arr, bid)
})

watch([() => props.businessId, params], () => { try { query.refetch?.() } catch {} }, { immediate: true })

function onEdit(id) {
  router.visit(`/business-units/${id}/edit`)
}
</script>
