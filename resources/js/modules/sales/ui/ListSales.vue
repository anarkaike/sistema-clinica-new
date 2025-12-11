<template>
  <div>
    <ListCard :items="items" key-field="id" v-model:expandedMap="expanded">
      <template #item="{ item: s }">
        <ListEntityItem :title="formatTitle(s)" :subtitle="formatSubtitle(s)" :initials="(String(s.status || 'V').slice(0,2).toUpperCase())" @click="onEdit(s.id)" />
      </template>
    </ListCard>
  </div>
  </template>

<script setup>
import ListCard from '@components/lists/ListCard.vue'
import ListEntityItem from '@components/lists/ListEntityItem.vue'
import { ref, computed, watch } from 'vue'
import { useListSales } from '../data/queries'
import { useSalesCatalog } from '../catalog/sales.store'
import { storeToRefs } from 'pinia'
import { pinia } from '../../../stores'
import { useFilteredPagedList } from '../../../common/lists/useFilteredPagedList'
import { saleMatches, scopeByBusiness } from '../utils/filter'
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
function formatTitle(s){
  const st = String(s.status || '').trim()
  return st ? `Status: ${st}` : 'Venda'
}
function formatSubtitle(s){
  const tot = Number(s.final_amount ?? s.total_amount ?? 0)
  const discount = Number(s.discount_amount ?? 0)
  const parts = [
    `R$ ${tot.toFixed?.(2) ?? tot}`,
    discount ? `desc. R$ ${discount.toFixed?.(2) ?? discount}` : null,
    s.notes ? String(s.notes) : null
  ].filter(Boolean)
  return parts.join(' • ')
}

const params = computed(() => ({ search: props.search, page: props.page, per_page: props.per_page, filters: props.filters }))
const query = useListSales(props.businessId, params)
const store = useSalesCatalog(pinia)
const { records } = storeToRefs(store)
const { items } = useFilteredPagedList(records, {
  businessIdRef: computed(() => props.businessId),
  searchRef: computed(() => props.searchLive),
  pageRef: computed(() => props.page),
  perPageRef: computed(() => props.per_page),
  matchFn: saleMatches,
  scopeFn: (arr, bid) => scopeByBusiness(arr, bid)
})

watch([() => props.businessId, params], () => { try { query.refetch?.() } catch {} }, { immediate: true })

function onEdit(id){ router.visit(`/sales/${id}/edit`) }
</script>
