<template>
  <EntityFormPage
    :title="t('patients.editTitle') as string"
    :subtitle="t('patients.editSubtitle') as string"
    :saving="saving"
    :success="success"
    :error="error"
    :onSubmit="onSubmit"
    :onCancel="goBack"
  >
    <template #fields>
      <div v-if="loaded">
        <div class="grid grid-cols-2 gap-3">
          <div>
            <label class="block text-sm text-neutral-600">{{ t('patients.fields.emergencyContactName') }}</label>
            <input v-model="form.emergency_contact_name" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
          </div>
          <div>
            <label class="block text-sm text-neutral-600">{{ t('patients.fields.emergencyContactPhone') }}</label>
            <input v-model="form.emergency_contact_phone" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
          </div>
        </div>
        <div>
          <label class="block text-sm text-neutral-600">{{ t('patients.fields.origin') }}</label>
          <input v-model="form.origin" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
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
import { UpdatePatientInput } from '../../modules/patients/domain/validation'
import { useUpdatePatient, usePatientById } from '../../modules/patients/data/queries'
import { useI18n } from 'vue-i18n'
import { translateIssues } from '../../common/i18n/zod'

const { t } = useI18n()
const page = usePage()
const id = Number(page.props?.id || 0)
const form = reactive({ emergency_contact_name: '', emergency_contact_phone: '', origin: '' })
const saving = ref(false)
const error = ref('')
const success = ref('')
const loaded = ref(false)
const mutation = useUpdatePatient()
const fetchQ = usePatientById(0, id)

onMounted(async () => {
  try {
    const data = await fetchQ.refetch?.()
    const r = data?.data?.value || null
    if (r) {
      form.emergency_contact_name = r.emergency_contact_name || ''
      form.emergency_contact_phone = r.emergency_contact_phone || ''
      form.origin = r.origin || ''
      loaded.value = true
    }
  } catch {}
})

async function onSubmit(){
  error.value = ''
  try { UpdatePatientInput.parse(form) } catch (e: any) { const msgs = translateIssues(e?.issues || []); error.value = String(msgs[0] || t('validation.invalid')); return }
  saving.value = true
  try {
    await mutation.mutateAsync({ id, payload: { ...form } })
    success.value = t('patients.updated') as string
    router.visit('/patients')
  } catch { error.value = String(t('patients.saveFailed')) } finally { saving.value = false }
}

function goBack(){ router.visit('/patients') }
</script>
