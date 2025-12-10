<template>
  <EntityFormPage
    :title="t('services.editTitle')"
    :subtitle="t('services.editSubtitle')"
    :saving="saving"
    :success="success"
    :error="error"
    :onSubmit="onSubmit"
    :onCancel="goBack"
  >
    <template #fields>
      <div v-if="loaded">
        <div>
          <label class="block text-sm text-neutral-600">{{ t('services.name') || 'Nome' }}</label>
          <input v-model="form.name" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
        </div>
        <div>
          <label class="block text-sm text-neutral-600">{{ t('services.description') || 'Descrição' }}</label>
          <textarea v-model="form.description" class="mt-1 w-full h-24 rounded border border-neutral-300 px-3"></textarea>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-sm text-neutral-600">{{ t('services.duration') || 'Duração (min)' }}</label>
            <input v-model.number="form.duration_minutes" type="number" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
          </div>
          <div>
            <label class="block text-sm text-neutral-600">{{ t('services.price') || 'Preço' }}</label>
            <input v-model.number="form.price" type="number" step="0.01" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
          </div>
        </div>
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-sm text-neutral-600">{{ t('services.pricePromotional') || 'Preço Promocional' }}</label>
            <input v-model.number="form.price_promotional" type="number" step="0.01" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
          </div>
          <div>
            <label class="block text-sm text-neutral-600">{{ t('services.active') || 'Ativo' }}</label>
            <input type="checkbox" v-model="form.is_active" />
          </div>
        </div>
        <div>
          <label class="block text-sm text-neutral-600">{{ t('services.packageOnly') || 'Somente pacote' }}</label>
          <input type="checkbox" v-model="form.is_package_only" />
        </div>
      </div>
      <div v-else class="p-4 text-sm text-neutral-600">{{ t('common.loading') }}</div>
    </template>
  </EntityFormPage>
</template>

<script setup lang="ts">
import EntityFormPage from '@components/pages/EntityFormPage.vue'
import { reactive, ref, onMounted } from 'vue'
import { useI18n } from 'vue-i18n'
import { router, usePage } from '@inertiajs/vue3'
import { UpdateServiceInput } from '../../modules/services/domain/validation'
import { useUpdateService, useServiceById } from '../../modules/services/data/queries'
import { translateIssues } from '../../common/i18n/zod'

const { t } = useI18n()
const page = usePage()
const id = Number(page.props?.id || 0)
const form = reactive({ name: '', description: '', duration_minutes: 30, price: 0, price_promotional: 0, is_active: true, is_package_only: false })
const saving = ref(false)
const error = ref('')
const success = ref('')
const loaded = ref(false)
const mutation = useUpdateService()
const fetchQ = useServiceById(0, id)

onMounted(async () => {
  try {
    const data = await fetchQ.refetch?.()
    const r = data?.data?.value || null
    if (r) {
      form.name = r.name || ''
      form.description = r.description || ''
      form.duration_minutes = r.duration_minutes ?? 30
      form.price = r.price ?? 0
      form.price_promotional = r.price_promotional ?? 0
      form.is_active = !!r.is_active
      form.is_package_only = !!r.is_package_only
      loaded.value = true
    }
  } catch {}
})

async function onSubmit(){
  error.value = ''
  try { UpdateServiceInput.parse(form) } catch (e: any) { try { const msgs = translateIssues(e?.issues || []); error.value = String(msgs[0] || t('validation.invalid')); } catch { error.value = t('validation.invalid') as string } return }
  saving.value = true
  try {
    await mutation.mutateAsync({ id, payload: { ...form } })
    success.value = t('services.updated') as string
    router.visit('/services')
  } catch { error.value = t('services.saveFailed') as string } finally { saving.value = false }
}

function goBack(){ router.visit('/services') }
</script>
