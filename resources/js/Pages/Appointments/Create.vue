<template>
  <EntityFormPage
    :title="t('appointments.createTitle')"
    :subtitle="t('appointments.createSubtitle')"
    :saving="saving"
    :success="success"
    :error="error"
    :onSubmit="onSubmit"
    :onCancel="goBack"
  >
    <template #fields>
      <div>
        <label class="block text-sm text-neutral-600">{{ t('appointments.fields.startTime') }}</label>
        <input v-model="form.start_time" type="datetime-local" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
      </div>
      <div>
        <label class="block text-sm text-neutral-600">{{ t('appointments.fields.endTime') }}</label>
        <input v-model="form.end_time" type="datetime-local" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
      </div>
      <div>
        <label class="block text-sm text-neutral-600">{{ t('appointments.fields.userPatientId') }}</label>
        <input v-model.number="form.user_patient_id" type="number" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
      </div>
      <div>
        <label class="block text-sm text-neutral-600">{{ t('appointments.fields.userId') }}</label>
        <input v-model.number="form.user_id" type="number" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
      </div>
      <div>
        <label class="block text-sm text-neutral-600">{{ t('appointments.fields.serviceId') }}</label>
        <input v-model.number="form.service_id" type="number" class="mt-1 w-full h-10 rounded border border-neutral-300 px-3" />
      </div>
      <div>
        <label class="block text-sm text-neutral-600">{{ t('appointments.fields.notesPublic') }}</label>
        <textarea v-model="form.notes_public" class="mt-1 w-full h-24 rounded border border-neutral-300 px-3"></textarea>
      </div>
      <div>
        <label class="block text-sm text-neutral-600">{{ t('appointments.fields.notesPrivate') }}</label>
        <textarea v-model="form.notes_private" class="mt-1 w-full h-24 rounded border border-neutral-300 px-3"></textarea>
      </div>
    </template>
  </EntityFormPage>
</template>

<script setup lang="ts">
import EntityFormPage from '@components/pages/EntityFormPage.vue'
import { reactive, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { router } from '@inertiajs/vue3'
import { CreateAppointmentInput } from '@modules/appointments/domain/validation'
import { useCreateAppointment } from '@modules/appointments/data/queries'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { translateIssues } from '@common/i18n/zod'
import { storeToRefs } from 'pinia'

const { t } = useI18n()
const auth = useAuthStore(pinia)
const { businessId } = storeToRefs(auth)

const form = reactive({
  business_id: businessId.value,
  business_unit_id: null,
  user_patient_id: null,
  user_id: null,
  service_id: null,
  sale_item_id: null,
  start_time: '',
  end_time: '',
  service_start_time: null,
  service_end_time: null,
  status_lookup_id: null,
  source: null,
  notes_private: '',
  notes_public: ''
})
const saving = ref(false)
const error = ref('')
const success = ref('')
const mutation = useCreateAppointment()

async function onSubmit() {
  error.value = ''
  try {
    CreateAppointmentInput.parse(form)
  } catch (e: any) {
    try {
      const msgs = translateIssues(e?.issues || [])
      error.value = String(msgs[0] || t('validation.invalid'))
    } catch {
      error.value = t('validation.invalid')
    }
    return
  }
  saving.value = true
  try {
    await mutation.mutateAsync({ ...form })
    success.value = t('appointments.created')
    router.visit('/agendamentos')
  } catch {
    error.value = t('appointments.saveFailed')
  } finally {
    saving.value = false
  }
}

function goBack() {
  router.visit('/appointments')
}
</script>
