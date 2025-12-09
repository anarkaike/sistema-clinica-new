<template>
  <div>
    <ListCard :items="items" key-field="id" v-model:expandedMap="expanded">
      <template #item="{ item: s }">
        <div class="flex items-center gap-3">
          <div class="h-10 w-10 rounded-full bg-neutral-200 flex items-center justify-center border border-neutral-300">
            {{ (s.name?.slice(0,2)?.toUpperCase()) }}
          </div>
          <div class="flex-1">
            <div class="flex items-center gap-2">
              <div class="font-bold">{{ s.name }}</div>
              <Badge variant="outline">{{ s.code || 'Serviço' }}</Badge>
            </div>
            <div class="flex items-center gap-5 text-sm text-neutral-600 mt-1">
              <span>{{ s.description }}</span>
            </div>
          </div>
        </div>
      </template>
    </ListCard>
  </div>
</template>

<script setup>
import ListCard from '@components/lists/ListCard.vue'
import Badge from '@components/ui/Badge.vue'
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

const expanded = ref({})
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

