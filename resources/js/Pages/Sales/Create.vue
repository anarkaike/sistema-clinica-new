<template>
  <EntityFormPage
    :title="t('sales.createTitle') as string"
    :subtitle="t('sales.createSubtitle') as string"
    :saving="saving"
    :success="success"
    :error="error"
    :onSubmit="onSubmit"
    :onCancel="goBack"
  >
    <template #fields>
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
    </template>
  </EntityFormPage>
</template>

<script setup lang="ts">
import EntityFormPage from '@components/pages/EntityFormPage.vue'
import { reactive, ref } from 'vue'
import { router } from '@inertiajs/vue3'
import { CreateSaleInput } from '../../modules/sales/domain/validation'
import { useCreateSale } from '../../modules/sales/data/queries'
import { useAuthStore } from '../../stores/auth'
import { pinia } from '../../stores'
import { useI18n } from 'vue-i18n'
import { translateIssues } from '../../common/i18n/zod'

const { t } = useI18n()
const auth = useAuthStore(pinia)
const business_id = Number(auth?.user?.business_id || 0)
const form = reactive({ business_id, total_amount: 0, discount_amount: 0, final_amount: 0, status: '', notes: '' })
const saving = ref(false)
const error = ref('')
const success = ref('')
const mutation = useCreateSale()

async function onSubmit(){
  error.value = ''
  try { CreateSaleInput.parse(form) } catch (e: any) { const msgs = translateIssues(e?.issues || []); error.value = String(msgs[0] || t('validation.invalid')); return }
  saving.value = true
  try {
    await mutation.mutateAsync({ ...form })
    success.value = t('sales.created') as string
    router.visit('/sales')
  } catch { error.value = String(t('sales.saveFailed')) } finally { saving.value = false }
}

function goBack(){ router.visit('/sales') }
</script>

