<template>
  <div>
    <ListCard :items="items" key-field="id" v-model:expandedMap="expanded">
      <template #item="{ item: it }">
        <div class="flex items-center gap-3">
          <ListEntityItem :title="formatTitle(it)" :subtitle="formatSubtitle(it)" :initials="String(it.quantity || 1)" />
          <GlobalButton label="Remover" confirm appearance="danger" onlyicon icon="Trash" @confirm="onRemove(it.id)" />
        </div>
      </template>
    </ListCard>
  </div>
</template>

<script setup>
import ListCard from '@components/lists/ListCard.vue'
import ListEntityItem from '@components/lists/ListEntityItem.vue'
import { ref, computed, watch } from 'vue'
import { useListSaleItems, useRemoveSaleItem } from '../data/queries'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'
import { useSaleItemsCatalog } from '../catalog/sale_items.store'
import { storeToRefs } from 'pinia'
import { pinia } from '../../../stores'
import { useFilteredPagedList } from '../../../common/lists/useFilteredPagedList'
import { saleItemMatches, scopeByBusiness } from '../utils/filter'

const props = defineProps({
  businessId: { type: Number, required: true },
  saleId: { type: Number, required: true },
  page: { type: Number, default: 1 },
  per_page: { type: Number, default: 20 }
})

const expanded = ref({})
function formatTitle(it){ return `Qtd: ${it.quantity} • R$ ${Number(it.unit_price).toFixed?.(2) ?? it.unit_price}` }
function formatSubtitle(it){ return `Total: R$ ${Number(it.total_price).toFixed?.(2) ?? it.total_price}` }

const params = computed(() => ({ search: '', page: props.page, per_page: props.per_page, filters: { sale_id: props.saleId } }))
const query = useListSaleItems(props.businessId, params)
const store = useSaleItemsCatalog(pinia)
const { records } = storeToRefs(store)
const { items } = useFilteredPagedList(records, {
  businessIdRef: computed(() => props.businessId),
  searchRef: computed(() => ''),
  pageRef: computed(() => props.page),
  perPageRef: computed(() => props.per_page),
  matchFn: saleItemMatches,
  scopeFn: (arr, bid) => scopeByBusiness(arr, bid)
})

watch([() => props.businessId, () => props.saleId, params], () => { try { query.refetch?.() } catch {} }, { immediate: true })
async function onRemove(id){ try { await removeQ.mutateAsync(id) } catch {} }
</script>
const removeQ = useRemoveSaleItem()
