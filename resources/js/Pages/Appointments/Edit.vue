<template>
  <EntityFormPage
    :title="t('appointments.editTitle')"
    :subtitle="t('appointments.editSubtitle')"
    :saving="saving"
    :success="success"
    :error="error"
    :onSubmit="onSubmit"
    :onCancel="goBack"
  >
    <template #fields>
      <div v-if="loaded">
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
import { UpdateAppointmentInput } from '@modules/appointments/domain/validation'
import { useUpdateAppointment, useAppointmentById } from '@modules/appointments/data/queries'
import { translateIssues } from '@common/i18n/zod'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { computed } from 'vue'

const { t } = useI18n()
const page = usePage()
const id = Number(page.props?.id || 0)
const form = reactive({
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
const loaded = ref(false)
const mutation = useUpdateAppointment()
const auth = useAuthStore(pinia)
const businessId = computed(() => Number(auth?.user?.business_id || 0))
const fetchQ = useAppointmentById(businessId.value, id)

onMounted(async () => {
  try {
    const data = await fetchQ.refetch?.()
    const r = data?.data?.value || null
    if (r) {
      form.business_unit_id = r.business_unit_id ?? null
      form.user_patient_id = r.user_patient_id ?? null
      form.user_id = r.user_id ?? null
      form.service_id = r.service_id ?? null
      form.sale_item_id = r.sale_item_id ?? null
      form.start_time = r.start_time ? new Date(r.start_time).toISOString().slice(0, 16) : ''
      form.end_time = r.end_time ? new Date(r.end_time).toISOString().slice(0, 16) : ''
      form.service_start_time = r.service_start_time ?? null
      form.service_end_time = r.service_end_time ?? null
      form.status_lookup_id = r.status_lookup_id ?? null
      form.source = r.source ?? null
      form.notes_private = r.notes_private || ''
      form.notes_public = r.notes_public || ''
      loaded.value = true
    }
  } catch {}
})

async function onSubmit() {
  error.value = ''
  try {
    UpdateAppointmentInput.parse(form)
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
    await mutation.mutateAsync({ id, payload: { ...form } })
    success.value = t('appointments.updated')
    router.visit('/agendamentos')
  } catch {
    error.value = t('appointments.saveFailed')
  } finally {
    saving.value = false
  }
}

function goBack() {
  router.visit('/agendamentos')
}
</script>

