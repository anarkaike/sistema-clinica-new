<template>
  <EntityFormPage
    :title="t('servicePackages.createTitle')"
    :subtitle="t('servicePackages.createSubtitle')"
    :saving="saving"
    :success="success"
    :error="error"
    :onSubmit="onSubmit"
    :onCancel="goBack"
  >
    <template #fields>
      <div>
        <label class="block text-sm text-neutral-600">{{ t('servicePackages.fields.name') }}</label>
        <input v-model="form.name" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" :placeholder="t('servicePackages.placeholders.name')" />
      </div>
      <div>
        <label class="block text-sm text-neutral-600">{{ t('servicePackages.fields.description') }}</label>
        <textarea v-model="form.description" class="mt-1 w-full h-24 rounded border border-neutral-300 px-3"></textarea>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
          <label class="block text-sm text-neutral-600">{{ t('servicePackages.fields.totalPrice') }}</label>
          <input v-model.number="form.total_price" type="number" step="0.01" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
        </div>
        <div>
          <label class="block text-sm text-neutral-600">{{ t('servicePackages.fields.discount') }}</label>
          <input v-model.number="form.discount_amount" type="number" step="0.01" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
        </div>
      </div>
      <div>
        <label class="block text-sm text-neutral-600">{{ t('servicePackages.fields.active') }}</label>
        <input type="checkbox" v-model="form.is_active" />
      </div>
    </template>
  </EntityFormPage>
</template>

<script setup lang="ts">
import EntityFormPage from '@components/pages/EntityFormPage.vue'
import { reactive, ref } from 'vue'
import { router } from '@inertiajs/vue3'
import { CreateServicePackageInput } from '@modules/service_packages/domain/validation'
import { useCreateServicePackage } from '@modules/service_packages/data/queries'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { useI18n } from 'vue-i18n'
import { translateIssues } from '@common/i18n/zod'
import { storeToRefs } from 'pinia'

const { t } = useI18n()
const auth = useAuthStore(pinia)
const { businessId } = storeToRefs(auth)
const form = reactive({ business_id: businessId.value, name: '', description: '', total_price: 0, discount_amount: 0, is_active: true })
const saving = ref(false)
const error = ref('')
const success = ref('')
const mutation = useCreateServicePackage()

async function onSubmit(){
  error.value = ''
  try { CreateServicePackageInput.parse(form) } catch (e: any) { try { const msgs = translateIssues(e?.issues || []); error.value = String(msgs[0] || t('validation.invalid')); } catch { error.value = t('validation.invalid') as string } return }
  saving.value = true
  try {
    await mutation.mutateAsync({ ...form })
    success.value = t('servicePackages.created') as string
    router.visit('/pacotes-de-procedimentos')
  } catch { error.value = t('servicePackages.saveFailed') as string } finally { saving.value = false }
}

function goBack(){ router.visit('/pacotes-de-procedimentos') }
</script>
