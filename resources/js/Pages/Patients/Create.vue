<template>
  <EntityFormPage
    :title="t('patients.createTitle') as string"
    :subtitle="t('patients.createSubtitle') as string"
    :saving="saving"
    :success="success"
    :error="error"
    :onSubmit="onSubmit"
    :onCancel="goBack"
  >
    <template #fields>
      <div>
        <label class="block text-sm text-neutral-600">{{ t('patients.fields.userId') }}</label>
        <UserSelect v-model="form.user_id" :businessId="businessId" />
      </div>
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
        <input v-model="form.origin" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" :placeholder="t('patients.placeholders.origin') as string" />
      </div>
    </template>
  </EntityFormPage>
</template>

<script setup lang="ts">
import EntityFormPage from '@components/pages/EntityFormPage.vue'
import { reactive, ref } from 'vue'
import { router } from '@inertiajs/vue3'
import { CreatePatientInput } from '../../modules/patients/domain/validation'
import { useCreatePatient } from '../../modules/patients/data/queries'
import { useI18n } from 'vue-i18n'
import { translateIssues } from '../../common/i18n/zod'
import UserSelect from '@components/forms/UserSelect.vue'
import { useAuthStore } from '../../stores/auth'
import { pinia } from '../../stores'

const { t } = useI18n()
const auth = useAuthStore(pinia)
const businessId = Number(auth?.user?.business_id || 0)
const form = reactive({ user_id: 0, emergency_contact_name: '', emergency_contact_phone: '', origin: '' })
const saving = ref(false)
const error = ref('')
const success = ref('')
const mutation = useCreatePatient()

async function onSubmit(){
  error.value = ''
  try { CreatePatientInput.parse(form) } catch (e: any) { const msgs = translateIssues(e?.issues || []); error.value = String(msgs[0] || t('validation.invalid')); return }
  saving.value = true
  try {
    await mutation.mutateAsync({ ...form })
    success.value = t('patients.created') as string
    router.visit('/patients')
  } catch { error.value = String(t('patients.saveFailed')) } finally { saving.value = false }
}

function goBack(){ router.visit('/patients') }
</script>
