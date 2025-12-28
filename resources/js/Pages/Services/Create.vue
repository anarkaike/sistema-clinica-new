<template>
  <EntityFormPage
    :title="t('services.createTitle')"
    :subtitle="t('services.createSubtitle')"
    :saving="saving"
    :success="success"
    :error="error"
    :onSubmit="onSubmit"
    :onCancel="goBack"
  >
    <template #fields>
      <div>
        <label class="block text-sm text-neutral-600">{{ t('services.fields.name') }}</label>
        <input v-model="form.name" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" :placeholder="t('services.placeholders.name')" />
      </div>
      <div>
        <label class="block text-sm text-neutral-600">{{ t('services.description') }}</label>
        <textarea v-model="form.description" class="mt-1 w-full h-24 rounded border border-neutral-300 px-3"></textarea>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
        <label class="block text-sm text-neutral-600">{{ t('services.duration') }}</label>
          <input v-model.number="form.duration_minutes" type="number" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
        </div>
        <div>
        <label class="block text-sm text-neutral-600">{{ t('services.price') }}</label>
          <input v-model.number="form.price" type="number" step="0.01" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
        </div>
      </div>
      <div class="grid grid-cols-2 gap-3">
        <div>
        <label class="block text-sm text-neutral-600">{{ t('services.pricePromotional') }}</label>
          <input v-model.number="form.price_promotional" type="number" step="0.01" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
        </div>
        <div>
        <label class="block text-sm text-neutral-600">{{ t('services.active') }}</label>
          <input type="checkbox" v-model="form.is_active" />
        </div>
      </div>
      <div>
        <label class="block text-sm text-neutral-600">{{ t('services.packageOnly') }}</label>
        <input type="checkbox" v-model="form.is_package_only" />
      </div>
    </template>
  </EntityFormPage>
</template>

<script setup lang="ts">
import EntityFormPage from '@components/pages/EntityFormPage.vue'
import { reactive, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { router } from '@inertiajs/vue3'
import { CreateServiceInput } from '@modules/services/domain/validation'
import { useCreateService } from '@modules/services/data/queries'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { translateIssues } from '@common/i18n/zod'
import { storeToRefs } from 'pinia'

const { t } = useI18n()
const auth = useAuthStore(pinia)
const { businessId } = storeToRefs(auth)

const form = reactive({ business_id: businessId.value, name: '', description: '', duration_minutes: 30, price: 0, price_promotional: 0, is_active: true, is_package_only: false })
const saving = ref(false)
const error = ref('')
const success = ref('')
const mutation = useCreateService()

async function onSubmit(){
  error.value = ''
  try { CreateServiceInput.parse(form) } catch (e: any) { try { const msgs = translateIssues(e?.issues || []); error.value = String(msgs[0] || t('validation.invalid')); } catch { error.value = t('validation.invalid') as string } return }
  saving.value = true
  try {
    await mutation.mutateAsync({ ...form })
    success.value = t('services.created') as string
    router.visit('/procedimentos')
  } catch { error.value = t('services.saveFailed') as string } finally { saving.value = false }
}

function goBack(){ router.visit('/procedimentos') }
</script>
