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
import { autoModules } from '../../auto/entities'
import { pinia } from '../../../stores'
import { storeToRefs } from 'pinia'
import { useFilteredPagedList } from '../../../common/lists/useFilteredPagedList'
import { useI18n } from 'vue-i18n'
const { t } = useI18n()

const props = defineProps({
  businessId: { type: Number, required: true },
  search: { type: String, default: '' },
  searchLive: { type: String, default: '' },
  page: { type: Number, default: 1 },
  per_page: { type: Number, default: 10 },
  filters: { type: Object, default: () => ({}) }
})

const expanded = ref({})
const formatSubtitle = (u) => {
  const parts = [u.email, u.phone, u.address].filter(Boolean)
  return parts.join(' • ')
}
const params = computed(() => ({ search: props.search, page: props.page, per_page: props.per_page, filters: props.filters }))
const query = autoModules.business_units.queries.useList(props.businessId, params)
const store = autoModules.business_units.useCatalog(pinia)
const { records } = storeToRefs(store)
const { items } = useFilteredPagedList(records, {
  businessIdRef: computed(() => props.businessId),
  searchRef: computed(() => props.searchLive),
  pageRef: computed(() => props.page),
  perPageRef: computed(() => props.per_page),
  matchFn: (e, term) => {
    const t = String(term || '').toLowerCase()
    return [e.name, e.email, e.phone, e.address].some(v => String(v || '').toLowerCase().includes(t))
  },
  scopeFn: (arr, bid) => (bid ? arr.filter(e => (e?.business_id == null || e?.business_id === bid)) : arr)
})

watch([() => props.businessId, params], () => { try { query.refetch?.() } catch {} }, { immediate: true })
</script>
