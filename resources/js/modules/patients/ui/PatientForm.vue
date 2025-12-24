<template>
  <div class="ctn-patient-form space-y-4">
    <!-- Dados do Usuário (seleção ou criação) -->
    <div class="border-b border-neutral-200 pb-4">
      <h3 class="text-sm font-semibold text-neutral-700 mb-3">{{ t('patients.sections.userData') }}</h3>
      <div v-if="!editingEntity">
        <FormField
          id="user_id"
          data-cy="patient-form-user-id"
          :label="t('patients.fields.userId')"
          type="select"
          v-model:value="localForm.user_id"
          :options="userOptions"
          :placeholder="t('patients.placeholders.selectUser')"
          required
        />
      </div>
      <div v-else class="p-3 bg-neutral-50 rounded-md">
        <div class="text-sm text-neutral-600">
          <span class="font-medium">{{ t('patients.fields.userId') }}:</span> {{ localForm.user_id }}
        </div>
        <div class="text-sm text-neutral-500 mt-1">
          {{ t('patients.messages.userCannotBeChanged') }}
        </div>
      </div>
    </div>

    <!-- Contato de Emergência -->
    <div class="border-b border-neutral-200 pb-4">
      <h3 class="text-sm font-semibold text-neutral-700 mb-3">{{ t('patients.sections.emergencyContact') }}</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <FormField
          id="emergency_contact_name"
          data-cy="patient-form-emergency-contact-name"
          :label="t('patients.fields.emergencyContactName')"
          type="text"
          v-model:value="localForm.emergency_contact_name"
          :placeholder="t('patients.placeholders.emergencyContactName')"
        />
        <FormField
          id="emergency_contact_phone"
          data-cy="patient-form-emergency-contact-phone"
          :label="t('patients.fields.emergencyContactPhone')"
          type="text"
          v-model:value="localForm.emergency_contact_phone"
          :placeholder="t('patients.placeholders.emergencyContactPhone')"
        />
      </div>
    </div>

    <!-- Origem -->
    <div class="border-b border-neutral-200 pb-4">
      <h3 class="text-sm font-semibold text-neutral-700 mb-3">{{ t('patients.sections.origin') }}</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <FormField
          id="origin"
          data-cy="patient-form-origin"
          :label="t('patients.fields.origin')"
          type="text"
          v-model:value="localForm.origin"
          :placeholder="t('patients.placeholders.origin')"
        />
        <FormField
          id="origin_lookup_id"
          data-cy="patient-form-origin-lookup"
          :label="t('patients.fields.originLookup')"
          type="select"
          v-model:value="localForm.origin_lookup_id"
          :options="originOptions"
          :placeholder="t('patients.placeholders.selectOrigin')"
        />
      </div>
    </div>

    <!-- Endereço -->
    <div class="border-b border-neutral-200 pb-4">
      <h3 class="text-sm font-semibold text-neutral-700 mb-3">{{ t('patients.sections.address') }}</h3>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
        <FormField
          id="address_street"
          data-cy="patient-form-address-street"
          :label="t('patients.fields.addressStreet')"
          type="text"
          v-model:value="localForm.address_street"
          :placeholder="t('patients.placeholders.addressStreet')"
          class="md:col-span-2"
        />
        <FormField
          id="address_number"
          data-cy="patient-form-address-number"
          :label="t('patients.fields.addressNumber')"
          type="text"
          v-model:value="localForm.address_number"
          :placeholder="t('patients.placeholders.addressNumber')"
        />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mt-3">
        <FormField
          id="address_complement"
          data-cy="patient-form-address-complement"
          :label="t('patients.fields.addressComplement')"
          type="text"
          v-model:value="localForm.address_complement"
          :placeholder="t('patients.placeholders.addressComplement')"
        />
        <FormField
          id="address_neighborhood"
          data-cy="patient-form-address-neighborhood"
          :label="t('patients.fields.addressNeighborhood')"
          type="text"
          v-model:value="localForm.address_neighborhood"
          :placeholder="t('patients.placeholders.addressNeighborhood')"
        />
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3 mt-3">
        <FormField
          id="address_city"
          data-cy="patient-form-address-city"
          :label="t('patients.fields.addressCity')"
          type="text"
          v-model:value="localForm.address_city"
          :placeholder="t('patients.placeholders.addressCity')"
        />
        <FormField
          id="address_state"
          data-cy="patient-form-address-state"
          :label="t('patients.fields.addressState')"
          type="text"
          v-model:value="localForm.address_state"
          :placeholder="t('patients.placeholders.addressState')"
          maxlength="2"
        />
        <FormField
          id="address_zip_code"
          data-cy="patient-form-address-zip-code"
          :label="t('patients.fields.addressZipCode')"
          type="text"
          v-model:value="localForm.address_zip_code"
          :placeholder="t('patients.placeholders.addressZipCode')"
        />
      </div>
    </div>

    <!-- Observações -->
    <div>
      <h3 class="text-sm font-semibold text-neutral-700 mb-3">{{ t('patients.sections.notes') }}</h3>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <FormField
          id="notes_public"
          data-cy="patient-form-notes-public"
          :label="t('patients.fields.notesPublic')"
          type="textarea"
          v-model:value="localForm.notes_public"
          :placeholder="t('patients.placeholders.notesPublic')"
          :rows="4"
        />
        <FormField
          id="notes_private"
          data-cy="patient-form-notes-private"
          :label="t('patients.fields.notesPrivate')"
          type="textarea"
          v-model:value="localForm.notes_private"
          :placeholder="t('patients.placeholders.notesPrivate')"
          :rows="4"
        />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import FormField from '@components/forms/FormField.vue'
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import type { Patient } from '../domain/model'
import { useEditingEntity } from '@composables/useEditingEntity'
import { useListUsers } from '@modules/users/data/queries'
import { useUsersCatalog } from '@modules/users/catalog/users.store'
import { storeToRefs } from 'pinia'
import { pinia } from '@/stores'
import { useAuthStore } from '@stores/auth'
import { useLookupsByType } from '@modules/lookups/data/queries'

const { t } = useI18n()
const { editingEntity } = useEditingEntity()

const props = defineProps<{
  modelValue: Patient
}>()

const emit = defineEmits(['update:modelValue'])

const localForm = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

// Obtém businessId para buscar usuários e lookups
const auth = useAuthStore(pinia)
const businessId = computed(() => {
  if (auth?.user?.business_id) {
    return Number(auth.user.business_id)
  }
  if (auth?.membership?.business_id) {
    return Number(auth.membership.business_id)
  }
  if (auth?.business?.business_id) {
    return Number(auth.business.business_id)
  }
  return 0
})

// Busca usuários para o select
const usersParams = computed(() => ({
  search: '',
  page: 1,
  per_page: 100,
  filters: {},
  business_id: businessId.value,
}))
const usersQuery = useListUsers(businessId.value || 1, usersParams)
const usersStore = useUsersCatalog(pinia)
const { records: usersRecords } = storeToRefs(usersStore)

const userOptions = computed(() => {
  // Tenta usar dados do catálogo primeiro
  const catalogUsers = Array.from(usersRecords.value.values())
  if (catalogUsers.length > 0) {
    return catalogUsers
      .filter((user: any) => user.is_active !== false)
      .map((user: any) => ({
        value: user.id,
        label: user.full_name || user.name || user.email,
        id: user.id,
      }))
      .sort((a, b) => a.label.localeCompare(b.label))
  }

  // Fallback para dados da query
  const queryData = usersQuery.data?.value
  const queryRows = queryData?.rows || []
  
  if (Array.isArray(queryRows) && queryRows.length > 0) {
    return queryRows
      .filter((user: any) => user.is_active !== false)
      .map((user: any) => ({
        value: user.id,
        label: user.full_name || user.name || user.email,
        id: user.id,
      }))
      .sort((a, b) => a.label.localeCompare(b.label))
  }

  return []
})

// Busca opções de origem (lookup)
const originLookupQuery = useLookupsByType('patient_origin', { idMode: 'id' })
const originOptions = computed(() => {
  const data = originLookupQuery.data?.value
  return Array.isArray(data) ? data : []
})
</script>

<style scoped>
/* Garantir que os campos no formulário de pacientes tenham cores corretas no modo claro */
.ctn-patient-form :deep(.ant-input),
.ctn-patient-form :deep(.ant-input-affix-wrapper),
.ctn-patient-form :deep(.ant-input-number),
.ctn-patient-form :deep(.ant-picker),
.ctn-patient-form :deep(.ant-select .ant-select-selector),
.ctn-patient-form :deep(.ant-textarea) {
  color: #1f2937 !important;
  background-color: #ffffff !important;
}

.ctn-patient-form :deep(.ant-input-affix-wrapper .ant-input),
.ctn-patient-form :deep(.ant-input-affix-wrapper input) {
  color: #1f2937 !important;
  background-color: transparent !important;
}

.ctn-patient-form :deep(.ant-input::placeholder),
.ctn-patient-form :deep(.ant-select-selection-placeholder),
.ctn-patient-form :deep(.ant-picker-input input::placeholder) {
  color: #9ca3af !important;
}

.ctn-patient-form :deep(.ant-select-arrow),
.ctn-patient-form :deep(.ant-picker-suffix),
.ctn-patient-form :deep(.anticon) {
  color: #6b7280 !important;
}

.ctn-patient-form :deep(.ant-select-selection-item),
.ctn-patient-form :deep(.ant-select-selection-search-input) {
  color: #1f2937 !important;
}
</style>




