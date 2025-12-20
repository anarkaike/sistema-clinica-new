<template>
  <div>
    <ListCard :items="items" key-field="id" v-model:expandedMap="expanded">
      <template #item="{ item: t }">
        <div class="flex items-center gap-3">
          <ListEntityItem :title="formatTitle(t)" :subtitle="formatSubtitle(t)" :initials="(String(t.payment_method || 'P').slice(0,2).toUpperCase())" />
          <GlobalButton :label="t('common.remove')" confirm appearance="danger" onlyicon icon="Trash" @confirm="onRemove(t.id)" />
        </div>
      </template>
    </ListCard>
  </div>
</template>

<script setup>
import ListCard from '@components/lists/ListCard.vue'
import ListEntityItem from '@components/lists/ListEntityItem.vue'
import { ref, computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { useListTransactions, useRemoveTransaction } from '../data/queries'
import GlobalButton from '@components/ui/buttons/GlobalButton.vue'

const { t } = useI18n()
import { useTransactionsCatalog } from '../catalog/transactions.store'
import { storeToRefs } from 'pinia'
import { pinia } from '../../../stores'
import { useFilteredPagedList } from '../../../common/lists/useFilteredPagedList'
import { transactionMatches, scopeByBusiness } from '../utils/filter'

const props = defineProps({
  businessId: { type: Number, required: true },
  saleId: { type: Number, required: true },
  page: { type: Number, default: 1 },
  per_page: { type: Number, default: 20 }
})

const expanded = ref({})
function formatTitle(t){ return `${t('common.currency')} ${Number(t.amount).toFixed?.(2) ?? t.amount} • ${String(t.payment_method || '')}` }
function formatSubtitle(t){ return `${String(t.status || '')} • ${String(t.transaction_date || '')}` }

const params = computed(() => ({ search: '', page: props.page, per_page: props.per_page, filters: { sale_id: props.saleId } }))
const query = useListTransactions(props.businessId, params)
const store = useTransactionsCatalog(pinia)
const { records } = storeToRefs(store)
const { items } = useFilteredPagedList(records, {
  businessIdRef: computed(() => props.businessId),
  searchRef: computed(() => ''),
  pageRef: computed(() => props.page),
  perPageRef: computed(() => props.per_page),
  matchFn: transactionMatches,
  scopeFn: (arr, bid) => scopeByBusiness(arr, bid)
})

watch([() => props.businessId, () => props.saleId, params], () => { try { query.refetch?.() } catch {} }, { immediate: true })
async function onRemove(id){ try { await removeQ.mutateAsync(id) } catch {} }
</script>
const removeQ = useRemoveTransaction()
