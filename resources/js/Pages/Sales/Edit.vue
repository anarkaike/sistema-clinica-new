<template>
  <EntityFormPage
    :title="t('sales.editTitle') as string"
    :subtitle="t('sales.editSubtitle') as string"
    :saving="saving"
    :success="success"
    :error="error"
    :onSubmit="onSubmit"
    :onCancel="goBack"
  >
    <template #fields>
      <div v-if="loaded">
        <div class="grid grid-cols-3 gap-3">
          <div>
            <label class="block text-sm text-neutral-600">{{ t('sales.fields.total') }}</label>
            <input v-model.number="form.total_amount" type="number" step="0.01" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
          </div>
          <div>
            <label class="block text-sm text-neutral-600">{{ t('sales.fields.discount') }}</label>
            <input v-model.number="form.discount_amount" type="number" step="0.01" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
          </div>
          <div>
            <label class="block text-sm text-neutral-600">{{ t('sales.fields.final') }}</label>
            <input v-model.number="form.final_amount" type="number" step="0.01" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-sm text-neutral-600">{{ t('sales.fields.status') }}</label>
            <input v-model="form.status" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
          </div>
          <div>
            <label class="block text-sm text-neutral-600">{{ t('sales.fields.notes') }}</label>
            <input v-model="form.notes" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
          </div>
        </div>
      </div>
      <div v-else class="p-4 text-sm text-neutral-600">{{ t('common.loading') }}</div>
    </template>
    <template #footer>
      <div class="mt-6 space-y-3">
        <div class="text-sm font-semibold">{{$t('Sales.Edit.text.itens_da_venda')}}</div>
        <div class="grid grid-cols-3 gap-3">
          <div>
            <label class="block text-sm text-neutral-600">Serviço</label>
            <ServiceSelect v-model="newItem.service_id" :businessId="businessId" />
          </div>
          <div>
            <label class="block text-sm text-neutral-600">{{$t('Commons.label.quantidade')}}</label>
            <input v-model.number="newItem.quantity" type="number" min="1" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
          </div>
          <div>
            <label class="block text-sm text-neutral-600">{{$t('Commons.label.preco_unitario')}}</label>
            <input v-model.number="newItem.unit_price" type="number" step="0.01" min="0" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
          </div>
        </div>
        <div class="flex items-center gap-3">
          <button class="px-3 py-2 rounded bg-neutral-800 text-white text-sm" @click.prevent="onAddItem">
            {{$t('Commons.button.adicionar_item')}}
          </button>
          <span class="text-sm text-neutral-600">
            Total do item: R$ {{ (newItem.quantity * newItem.unit_price).toFixed?.(2) ?? (newItem.quantity * newItem.unit_price) }}
          </span>
        </div>
        <div class="mt-3">
          <ListSaleItems :businessId="businessId" :saleId="id" />
        </div>
      </div>

      <div class="mt-10 space-y-3">
        <div class="text-sm font-semibold">Pagamentos</div>
        <div class="grid grid-cols-4 gap-3">
          <div>
            <label class="block text-sm text-neutral-600">{{$t('Commons.label.valor')}}</label>
            <input v-model.number="newTx.amount" type="number" step="0.01" min="0" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
          </div>
          <div>
            <label class="block text-sm text-neutral-600">Método</label>
            <input v-model="newTx.payment_method" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" placeholder="pix/cartão/dinheiro" />
          </div>
          <div>
            <label class="block text-sm text-neutral-600">{{$t('Commons.label.status')}}</label>
            <input v-model="newTx.status" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" placeholder="paid/pending" />
          </div>
          <div>
            <label class="block text-sm text-neutral-600">{{ t('sales.fields.date') }}</label>
            <input v-model="newTx.transaction_date" type="date" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
          </div>
        </div>
        <div class="flex items-center gap-3">
          <button class="px-3 py-2 rounded bg-neutral-800 text-white text-sm" @click.prevent="onAddTransaction">{{ t('sales.registerPayment') }}</button>
          <span class="text-sm text-neutral-600">R$ {{ Number(newTx.amount || 0).toFixed?.(2) ?? newTx.amount }}</span>
        </div>
        <div class="mt-3">
          <ListTransactions :businessId="businessId" :saleId="id" />
        </div>
      </div>

      <div class="mt-10">
        <Card :title="t('sales.summaryTitle')">
          <div class="grid grid-cols-5 gap-3 text-sm">
            <div>
              <div class="text-neutral-500">{{ t('sales.itemsTotal') }}</div>
              <div class="font-semibold">R$ {{ itemsTotal.toFixed?.(2) ?? itemsTotal }}</div>
            </div>
            <div>
              <div class="text-neutral-500">{{ t('sales.discount') }}</div>
              <div class="font-semibold">R$ {{ Number(form.discount_amount || 0).toFixed?.(2) ?? form.discount_amount }}</div>
            </div>
            <div>
              <div class="text-neutral-500">{{ t('sales.finalTotal') }}</div>
              <div class="font-semibold">R$ {{ Number(form.final_amount || 0).toFixed?.(2) ?? form.final_amount }}</div>
            </div>
            <div>
              <div class="text-neutral-500">{{ t('sales.paymentsTotal') }}</div>
              <div class="font-semibold">R$ {{ paymentsTotal.toFixed?.(2) ?? paymentsTotal }}</div>
            </div>
            <div>
              <div class="text-neutral-500">{{ t('sales.balance') }}</div>
              <div class="font-semibold">R$ {{ (Number(form.final_amount || 0) - Number(paymentsTotal || 0)).toFixed?.(2) ?? (Number(form.final_amount || 0) - Number(paymentsTotal || 0)) }}</div>
            </div>
          </div>
        </Card>
      </div>
    </template>
  </EntityFormPage>
</template>

<script setup lang="ts">
import EntityFormPage from '@components/pages/EntityFormPage.vue'
import { reactive, ref, onMounted } from 'vue'
import { router, usePage } from '@inertiajs/vue3'
import { UpdateSaleInput } from '../../modules/sales/domain/validation'
import { useUpdateSale, useSaleById } from '../../modules/sales/data/queries'
import { useI18n } from 'vue-i18n'
import { translateIssues } from '../../common/i18n/zod'
import ServiceSelect from '@components/forms/ServiceSelect.vue'
import ListSaleItems from '../../modules/sale_items/ui/ListSaleItems.vue'
import { useCreateSaleItem } from '../../modules/sale_items/data/queries'
import ListTransactions from '../../modules/transactions/ui/ListTransactions.vue'
import { useCreateTransaction } from '../../modules/transactions/data/queries'
import Card from '@components/ui/Card.vue'
import { useAuthStore } from '../../stores/auth'
import { pinia } from '../../stores'

const { t } = useI18n()
const page = usePage()
const id = Number(page.props?.id || 0)
const form = reactive({ total_amount: 0, discount_amount: 0, final_amount: 0, status: '', notes: '' })
const saving = ref(false)
const error = ref('')
const success = ref('')
const loaded = ref(false)
const mutation = useUpdateSale()
const fetchQ = useSaleById(0, id)
const auth = useAuthStore(pinia)
const businessId = Number(auth?.user?.business_id || 0)
const createItem = useCreateSaleItem()
const newItem = reactive({ service_id: 0, quantity: 1, unit_price: 0 })
const createTx = useCreateTransaction()
const today = new Date().toISOString().slice(0,10)
const newTx = reactive({ amount: 0, payment_method: '', status: 'paid', transaction_date: today })
import { useSaleItemsCatalog } from '../../modules/sale_items/catalog/sale_items.store'
import { useTransactionsCatalog } from '../../modules/transactions/catalog/transactions.store'
import { storeToRefs } from 'pinia'
import { computed, watch } from 'vue'
import { computeItemsTotal, computePaymentsTotal, computeFinalAmount } from '../../modules/sales/utils/totals'
const itemsStore = useSaleItemsCatalog(pinia)
const txStore = useTransactionsCatalog(pinia)
const { records: itemRecords } = storeToRefs(itemsStore)
const { records: txRecords } = storeToRefs(txStore)
const itemsTotal = computed(() => {
  const list = Array.from(itemRecords.value.values()).filter((it: any) => Number(it?.sale_id || 0) === id && (!businessId || Number(it?.business_id || 0) === businessId))
  return computeItemsTotal(list as any)
})
const paymentsTotal = computed(() => {
  const list = Array.from(txRecords.value.values()).filter((t: any) => Number(t?.sale_id || 0) === id && (!businessId || Number(t?.business_id || 0) === businessId))
  return computePaymentsTotal(list as any)
})
watch(itemsTotal, (v) => { form.total_amount = Number(v || 0); form.final_amount = computeFinalAmount(Number(v || 0), Number(form.discount_amount || 0)) })

onMounted(async () => {
  try {
    const data = await fetchQ.refetch?.()
    const s = data?.data?.value || null
    if (s) {
      form.total_amount = Number(s.total_amount || 0)
      form.discount_amount = Number(s.discount_amount || 0)
      form.final_amount = Number(s.final_amount || 0)
      form.status = String(s.status || '')
      form.notes = String(s.notes || '')
      loaded.value = true
    }
  } catch {}
})

async function onSubmit(){
  error.value = ''
  try { UpdateSaleInput.parse(form) } catch (e: any) { const msgs = translateIssues(e?.issues || []); error.value = String(msgs[0] || t('validation.invalid')); return }
  saving.value = true
  try {
    await mutation.mutateAsync({ id, payload: { ...form } })
    success.value = t('sales.updated') as string
    router.visit('/sales')
  } catch { error.value = String(t('sales.saveFailed')) } finally { saving.value = false }
}

async function onAddItem(){
  error.value = ''
  const total_price = Number(newItem.quantity) * Number(newItem.unit_price)
  try {
    await createItem.mutateAsync({ business_id: businessId, sale_id: id, service_id: Number(newItem.service_id || 0) || undefined, quantity: Number(newItem.quantity || 1), unit_price: Number(newItem.unit_price || 0), total_price })
    newItem.service_id = 0
    newItem.quantity = 1
    newItem.unit_price = 0
  } catch (e: any) {
    error.value = String(t('sales.saveFailed'))
  }
}

async function onAddTransaction(){
  error.value = ''
  try {
    await createTx.mutateAsync({ business_id: businessId, sale_id: id, amount: Number(newTx.amount || 0), payment_method: String(newTx.payment_method || ''), status: String(newTx.status || ''), transaction_date: String(newTx.transaction_date || today) })
    newTx.amount = 0
    newTx.payment_method = ''
    newTx.status = 'paid'
    newTx.transaction_date = today
  } catch (e: any) {
    error.value = String(t('sales.saveFailed'))
  }
}

function goBack(){ router.visit('/sales') }
</script>
