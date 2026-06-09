<template>
  <AppModal
    :open="open"
    size="md"
    :title="t('experience.feedbackModal.title')"
    :subtitle="t('experience.feedbackModal.subtitle')"
    @update:open="$emit('update:open', $event)"
    @cancel="$emit('update:open', false)"
  >
    <a-form layout="vertical" class="!space-y-4">
      <a-form-item :label="t('experience.feedbackModal.patient')" required>
        <a-select
          v-model:value="form.user_patient_id"
          :options="patients"
          :loading="loadingPatients"
          show-search
          option-filter-prop="label"
          :placeholder="t('experience.feedbackModal.patientPlaceholder')"
        />
      </a-form-item>

      <a-form-item :label="t('experience.feedbackModal.nps')">
        <a-select v-model:value="form.nps_score" :options="npsOptions" allow-clear :placeholder="t('experience.feedbackModal.npsPlaceholder')" />
      </a-form-item>

      <a-form-item :label="t('experience.feedbackModal.rating')">
        <a-rate v-model:value="form.rating" allow-clear />
      </a-form-item>

      <a-form-item :label="t('experience.feedbackModal.comment')">
        <a-textarea v-model:value="form.comment" :rows="3" :placeholder="t('experience.feedbackModal.commentPlaceholder')" />
      </a-form-item>

      <a-form-item>
        <a-checkbox v-model:checked="form.is_complaint">{{ t('experience.feedbackModal.isComplaint') }}</a-checkbox>
      </a-form-item>

      <p v-if="error" class="text-red-500 text-xs">{{ error }}</p>
    </a-form>

    <template #footer>
      <div class="flex justify-end gap-2 w-full">
        <SecondaryButton :label="t('common.cancel')" @click="$emit('update:open', false)" />
        <PrimaryButton :label="t('common.save')" :loading="saving" @click="onSubmit" />
      </div>
    </template>
  </AppModal>
</template>

<script setup lang="ts">
import { computed, watch } from 'vue'
import { useI18n } from 'vue-i18n'
import AppModal from '@components/ui/AppModal.vue'
import PrimaryButton from '@components/ui/buttons/PrimaryButton.vue'
import SecondaryButton from '@components/ui/buttons/SecondaryButton.vue'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { useFeedbackForm } from '@composables/useFeedbackForm'

const props = defineProps<{ open: boolean }>()
const emit = defineEmits<{ 'update:open': [boolean]; saved: [] }>()

const { t } = useI18n()
const auth = useAuthStore(pinia)
const businessId = computed(() => auth.businessId)
const businessUnitId = computed(() => auth.businessUnitId)

const { form, patients, loadingPatients, saving, error, loadPatients, submit } = useFeedbackForm(businessId, businessUnitId)

const npsOptions = Array.from({ length: 11 }, (_, i) => ({ value: i, label: String(i) }))

watch(
  () => props.open,
  (isOpen) => {
    if (isOpen) {
      loadPatients()
    }
  },
  { immediate: true }
)

async function onSubmit(): Promise<void> {
  const ok = await submit()
  if (ok) {
    emit('saved')
    emit('update:open', false)
  }
}
</script>
