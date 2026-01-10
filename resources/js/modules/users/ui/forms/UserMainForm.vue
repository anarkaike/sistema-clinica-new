<template>
  <div>
    <div class="flex flex-col md:flex-row gap-3">
      <FormField
        id="avatar_url"
        data-cy="user-form-avatar"
        :label="t('entities.user.avatar.label')"
        type="image"
        v-model="localForm.avatar_url"
        imageVariant="circle"
        class="col-span-full flex justify-center"
      />
      <div class="flex-1 md:grid md:grid-cols-[repeat(auto-fit,minmax(150px,1fr))] gap-3">
        <FormField id="full_name" class="col-span-2" data-cy="user-form-full-name" type="text"
          :label="t('entities.user.fullName.label')" v-model:value="localForm.full_name"
          :placeholder="t('entities.user.fullName.placeholder')"
          :error="getFieldError('full_name').value"
        />
        <FormField id="email" class="col-span-2" data-cy="user-form-email" type="email"
          :label="t('entities.user.email.label')" v-model:value="localForm.email"
          :placeholder="t('entities.user.email.placeholder')"
          :error="getFieldError('email').value"
        />
        <FormField
          name="phone"
          :id="formId('phone')"
          :label="t('Phone')"
          v-model:value="localForm.phone"
          type="phone"
          :phoneMask="'br_full'"
          :placeholder="t('Enter phone')"
          :theme="theme"
          class="col-span-12 sm:col-span-6"
          :error="getFieldError('phone').value"
        />
        <FormField
          name="email"
          id="email"
          data-cy="user-form-email"
          :label="t('entities.user.email.label')"
          type="email"
          v-model:value="localForm.email"
          :placeholder="t('entities.user.email.placeholder')"
        />
        <FormField
          id="status"
          data-cy="user-form-status"
          :label="t('entities.user.status.label')"
          type="select"
          v-model:value="displayStatus"
          :options="statusOptions"
          :error="getFieldError('status').value"
        />
        <FormField
          id="role"
          data-cy="user-form-role"
          :label="t('entities.user.role.label')"
          type="select"
          v-model:value="localForm.role"
          :options="roleOptions"
          :placeholder="t('entities.user.role.placeholder')"
          :error="getFieldError('role').value"
        />
        <FormField
          id="cpf"
          data-cy="user-form-cpf"
          :label="t('entities.user.cpf.label')"
          type="cpfcnpj"
          v-model:value="localForm.cpf"
          :placeholder="t('entities.user.cpf.placeholder')"
          :error="getFieldError('cpf').value"
        />
        <FormField
          id="birth_date"
          data-cy="user-form-birth-date"
          :label="t('entities.user.birthDate.label')"
          type="date"
          v-model:value="localForm.birth_date"
          :error="getFieldError('birth_date').value"
        />
      </div>
    </div>
    <div v-if="!editingEntity" class="mt-3 grid grid-cols-2 gap-3">
      <FormField
        id="password"
        data-cy="user-form-password"
        :label="t('entities.user.password.label')"
        type="password"
        v-model:value="localForm.password"
        :placeholder="t('entities.user.password.placeholder')"
        autocomplete="new-password"
        :error="getFieldError('password').value"
      />
      <FormField
        id="password_confirmation"
        data-cy="user-form-password-confirmation"
        :label="t('entities.user.passwordConfirmation.label')"
        type="password"
        v-model:value="localForm.password_confirmation"
        :placeholder="t('entities.user.passwordConfirmation.placeholder')"
        autocomplete="new-password"
        :error="getFieldError('password_confirmation').value"
      />
    </div>
    <div v-else class="mt-3 grid grid-cols-2 gap-3">
      <FormField
        id="password"
        data-cy="user-form-password"
        :label="t('entities.user.password.label')"
        type="password"
        v-model:value="localForm.password"
        :placeholder="t('entities.user.passwordChange.placeholder')"
        autocomplete="new-password"
      />
      <FormField
        id="password_confirmation"
        data-cy="user-form-password-confirmation"
        :label="t('entities.user.passwordConfirmation.label')"
        type="password"
        v-model:value="localForm.password_confirmation"
        :placeholder="t('entities.user.passwordConfirmation.placeholder')"
        autocomplete="new-password"
      />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, computed, watch, inject } from 'vue'
import { useI18n } from 'vue-i18n'
import FormField from '@components/forms/FormField.vue'
import { useListRoles } from '@/modules/roles/data/queries'
import { useBusinessId } from '@/modules/business/composables/useBusinessId'
import { useListLookups } from '@/modules/lookups/data/queries'
import type { FormErrorsState } from '@/composables/useFormErrors'
import { useUserStatusOptions } from '@/modules/users/data/lookups'
import { storeToRefs } from 'pinia'
import { pinia } from '@/stores'
import { useAuthStore } from '@stores/auth'
import { useEditingEntity } from '@composables/useEditingEntity'

const { t } = useI18n()
const { editingEntity } = useEditingEntity()

const formId = (id: string) => `user-form-${id}`

// Injetar formErrors do componente pai
const formErrors = inject<FormErrorsState>('formErrors', {
  errors: ref(new Map()),
  hasErrors: ref(false),
  getError: () => undefined,
  setError: () => {},
  setErrors: () => {},
  clearError: () => {},
  clearAll: () => {},
  fromZodError: () => {},
  fromApiError: () => {}
})

// Computed para obter erros de cada campo
const getFieldError = (field: string) => computed(() => formErrors.getError(field))

const props = defineProps<{
  modelValue: User
  theme?: 'light' | 'dark'
}>()

const emit = defineEmits(['update:modelValue'])

const localForm = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

// Obtém businessId para buscar roles
// ⚠️ NOTA: business_id vem do auth.user (injetado pelo middleware para contexto de sessão)
const auth = useAuthStore(pinia)
const { businessId } = storeToRefs(auth)

// Busca opções de status dinamicamente
const statusQuery = useUserStatusOptions('value')
const statusOptions = computed(() => {
  const data = statusQuery.data?.value
  const result = Array.isArray(data) ? data : []
  return result
})

// Busca opções de role via query e catálogo
const rolesParams = computed(() => ({
  search: '',
  page: 1,
  per_page: 100,
  filters: {}
}))
const rolesQuery = useListRoles(businessId.value || 1, rolesParams)
const rolesStore = useRolesCatalog(pinia)
const { records: rolesRecords } = storeToRefs(rolesStore)

const roleOptions = computed(() => {
  // Verifica se o usuário logado é admin-saas
  const userRole = auth.user?.role || auth.membership?.role || null
  const isAdminSaas = userRole === 'admin-saas'

  // Primeiro tenta usar dados do catálogo
  const catalogRoles = Array.from(rolesRecords.value.values())
  if (catalogRoles.length > 0) {
    return catalogRoles
      .filter((role: any) => {
        // Filtra roles admin-saas se o usuário não for admin-saas
        if (!isAdminSaas && role.is_admin_saas) {
          return false
        }
        return role.slug && role.role_name
      })
      .map((role: any) => ({
        value: role.slug,
        label: role.role_name,
        id: role.id || role.role_id,
        description: role.description
      }))
      .sort((a, b) => a.label.localeCompare(b.label))
  }

  // Se catálogo vazio, tenta usar dados do query
  const queryData = rolesQuery.data?.value
  const queryRows = queryData?.rows || []

  if (Array.isArray(queryRows) && queryRows.length > 0) {
    return queryRows
      .filter((role: any) => {
        // Filtra roles admin-saas se o usuário não for admin-saas
        if (!isAdminSaas && role?.is_admin_saas) {
          return false
        }
        return role?.slug && role?.role_name
      })
      .map((role: any) => ({
        value: role.slug,
        label: role.role_name,
        id: role.id || role.role_id,
        description: role.description
      }))
      .sort((a, b) => a.label.localeCompare(b.label))
  }

  return []
})

const displayStatus = computed({
  get: () => (localForm.value.is_active !== false ? 'active' : 'inactive'),
  set: (value) => {
    localForm.value.is_active = value === 'active'
  },
})
</script>
