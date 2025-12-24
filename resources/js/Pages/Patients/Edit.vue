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
        <PatientForm v-model="form" />
      </div>
      <div v-else class="p-4 text-sm text-neutral-600">{{ t('common.loading') }}</div>
    </template>
  </EntityFormPage>
</template>

<script setup lang="ts">
import EntityFormPage from '@components/pages/EntityFormPage.vue'
import PatientForm from '@modules/patients/ui/PatientForm.vue'
import { reactive, ref, onMounted, computed } from 'vue'
import { router, usePage } from '@inertiajs/vue3'
import { UpdatePatientInput } from '@modules/patients/domain/validation'
import { useUpdatePatient, usePatientById } from '@modules/patients/data/queries'
import { useI18n } from 'vue-i18n'
import { translateIssues } from '@common/i18n/zod'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import type { Patient } from '@modules/patients/domain/model'

const { t } = useI18n()
const page = usePage()
const id = Number(page.props?.id || 0)
const auth = useAuthStore(pinia)
const businessId = computed(() => {
  if (auth?.user?.business_id) {
    return Number(auth.user.business_id)
  }
  if (auth?.membership?.business_id) {
    return Number(auth.membership.business_id)
  }
  return 0
})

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
const loaded = ref(false)
const mutation = useUpdatePatient()
const fetchQ = usePatientById(businessId.value, id)

onMounted(async () => {
  try {
    const data = await fetchQ.refetch?.()
    const patient = data?.data?.value || null
    if (patient) {
      form.id = patient.id || 0
      form.user_id = patient.user_id || 0
      form.emergency_contact_name = patient.emergency_contact_name || null
      form.emergency_contact_phone = patient.emergency_contact_phone || null
      form.notes_private = patient.notes_private || null
      form.notes_public = patient.notes_public || null
      form.origin = patient.origin || null
      form.origin_lookup_id = patient.origin_lookup_id || null
      form.address_street = patient.address_street || null
      form.address_number = patient.address_number || null
      form.address_complement = patient.address_complement || null
      form.address_neighborhood = patient.address_neighborhood || null
      form.address_city = patient.address_city || null
      form.address_state = patient.address_state || null
      form.address_zip_code = patient.address_zip_code || null
      loaded.value = true
    }
  } catch (err: any) {
    error.value = String(err?.message || t('patients.loadFailed'))
  }
})

async function onSubmit() {
  error.value = ''
  try {
    UpdatePatientInput.parse(form)
  } catch (e: any) {
    const msgs = translateIssues(e?.issues || [])
    error.value = String(msgs[0] || t('validation.invalid'))
    return
  }
  saving.value = true
  try {
    await mutation.mutateAsync({ id, payload: { ...form } })
    success.value = t('patients.updated') as string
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
