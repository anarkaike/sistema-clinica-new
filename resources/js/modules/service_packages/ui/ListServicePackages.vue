<template>
  <div>
    <ListCard :items="items" key-field="id" v-model:expandedMap="expanded">
      <template #item="{ item: p }">
        <ListEntityItem :title="p.name" :subtitle="`${t('servicePackages.itemsLabel')}: ${p.items_count ?? '-' } • R$ ${p.total_price.toFixed?.(2) ?? p.total_price}`" :initials="(p.name?.slice(0,2)?.toUpperCase())" />
      </template>
    </ListCard>
  </div>
</template>

<script setup>
import ListCard from '@components/lists/ListCard.vue'
import ListEntityItem from '@components/lists/ListEntityItem.vue'
import { ref, computed, watch } from 'vue'
import { useListServicePackages } from '../data/queries'
import { useServicePackagesCatalog } from '../catalog/service_packages.store'
import { storeToRefs } from 'pinia'
import { pinia } from '../../../stores'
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
const params = computed(() => ({ search: props.search, page: props.page, per_page: props.per_page, filters: props.filters }))
const query = useListServicePackages(props.businessId, params)
const store = useServicePackagesCatalog(pinia)
const { records } = storeToRefs(store)
const { items } = useFilteredPagedList(records, { businessIdRef: computed(() => props.businessId), searchRef: computed(() => props.searchLive), pageRef: computed(() => props.page), perPageRef: computed(() => props.per_page), matchFn: (e, t) => {
  const term = String(t || '').toLowerCase(); if (!term) return true
  const name = String(e?.name || '').toLowerCase()
  const desc = String(e?.description || '').toLowerCase()
  return name.includes(term) || desc.includes(term)
}, scopeFn: (arr) => arr })

watch([() => props.businessId, params], () => { try { query.refetch?.() } catch {} }, { immediate: true })
</script>
