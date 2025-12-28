<template>
  <EntityFormPage
    :title="t('servicePackages.editTitle')"
    :subtitle="t('servicePackages.editSubtitle')"
    :saving="saving"
    :success="success"
    :error="error"
    :onSubmit="onSubmit"
    :onCancel="goBack"
  >
    <template #fields>
      <div v-if="loaded">
        <div>
          <label class="block text-sm text-neutral-600">{{ t('servicePackages.fields.name') }}</label>
          <input v-model="form.name" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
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
      </div>
      <div v-else class="p-4 text-sm text-neutral-600">{{ t('common.loading') }}</div>
    </template>
  </EntityFormPage>
</template>

<script setup lang="ts">
import EntityFormPage from '@components/pages/EntityFormPage.vue'
import { reactive, ref, onMounted } from 'vue'
import { router, usePage } from '@inertiajs/vue3'
import { UpdateServicePackageInput } from '@modules/service_packages/domain/validation'
import { useUpdateServicePackage, useServicePackageById } from '@modules/service_packages/data/queries'
import { useI18n } from 'vue-i18n'
import { translateIssues } from '@common/i18n/zod'

const { t } = useI18n()
const page = usePage()
const id = Number(page.props?.id || 0)
const form = reactive({ name: '', description: '', total_price: 0, discount_amount: 0, is_active: true })
const saving = ref(false)
const error = ref('')
const success = ref('')
const loaded = ref(true)
const mutation = useUpdateServicePackage()
const fetchQ = useServicePackageById(0, id)

onMounted(async () => {
  try {
    const data = await fetchQ.refetch?.()
    const r = data?.data?.value || null
    if (r) {
      form.name = r.name || ''
      form.description = r.description || ''
      form.total_price = r.total_price ?? 0
      form.discount_amount = r.discount_amount ?? 0
      form.is_active = !!r.is_active
      loaded.value = true
    }
  } catch {}
})

async function onSubmit(){
  error.value = ''
  try { UpdateServicePackageInput.parse(form) } catch (e: any) { try { const msgs = translateIssues(e?.issues || []); error.value = String(msgs[0] || t('validation.invalid')); } catch { error.value = t('validation.invalid') as string } return }
  saving.value = true
  try {
    await mutation.mutateAsync({ id, payload: { ...form } })
    success.value = t('servicePackages.updated') as string
    router.visit('/pacotes-de-procedimentos')
  } catch { error.value = t('servicePackages.saveFailed') as string } finally { saving.value = false }
}

function goBack(){ router.visit('/pacotes-de-procedimentos') }
</script>
