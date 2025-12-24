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
      <PatientForm v-model="form" />
    </template>
  </EntityFormPage>
</template>

<script setup lang="ts">
import EntityFormPage from '@components/pages/EntityFormPage.vue'
import PatientForm from '@modules/patients/ui/PatientForm.vue'
import { reactive, ref } from 'vue'
import { router } from '@inertiajs/vue3'
import { CreatePatientInput } from '@modules/patients/domain/validation'
import { useCreatePatient } from '@modules/patients/data/queries'
import { useI18n } from 'vue-i18n'
import { translateIssues } from '@common/i18n/zod'
import type { Patient } from '@modules/patients/domain/model'

const { t } = useI18n()
const form = reactive<Partial<Patient>>({
  id: 0,
  user_id: 0,
  emergency_contact_name: null,
  emergency_contact_phone: null,
  notes_private: null,
  notes_public: null,
  origin: null,
  origin_lookup_id: null,
  address_street: null,
  address_number: null,
  address_complement: null,
  address_neighborhood: null,
  address_city: null,
  address_state: null,
  address_zip_code: null,
})
const saving = ref(false)
const error = ref('')
const success = ref('')
const mutation = useCreatePatient()

async function onSubmit() {
  error.value = ''
  try {
    CreatePatientInput.parse(form)
  } catch (e: any) {
    const msgs = translateIssues(e?.issues || [])
    error.value = String(msgs[0] || t('validation.invalid'))
    return
  }
  saving.value = true
  try {
    await mutation.mutateAsync({ ...form })
    success.value = t('patients.created') as string
    setTimeout(() => {
      router.visit('/patients')
    }, 1000)
  } catch (err: any) {
    error.value = String(err?.message || t('patients.saveFailed'))
  } finally {
    saving.value = false
  }
}

function goBack() {
  router.visit('/patients')
}
</script>
