<template>
  <div>
    <div class="flex flex-col md:flex-row gap-3">
      <FormField
        id="avatar_url"
        data-cy="user-form-avatar"
        :label="t('entities.user.avatar.label')"
        type="image"
        v-model="localForm.avatar_url"
        imageVariant="square"
        class="col-span-full flex justify-center"
      />
      <div class="flex-1 space-y-3">
        <!-- Nome e Email -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
          <FormField id="full_name" data-cy="user-form-full-name" type="text"
            :label="t('entities.user.fullName.label')" v-model:value="(localForm.full_name ?? undefined)"
            :placeholder="t('entities.user.fullName.placeholder')"
            :error="getFieldError('full_name').value"
            required
          />

          <!-- Fake inputs to trick browser autocomplete (hidden but visible to browser) -->
          <div style="opacity: 0; position: absolute; top: 0; left: 0; height: 0; width: 0; z-index: -1; overflow: hidden;">
            <input type="text" name="fake_email_prevent_autofill" autocomplete="username" tabindex="-1">
            <input type="password" name="fake_password_prevent_autofill" autocomplete="new-password" tabindex="-1">
          </div>

          <FormField id="email" data-cy="user-form-email" type="email"
            :label="t('entities.user.email.label')" v-model:value="localForm.email"
            :placeholder="t('entities.user.email.placeholder')"
            theme="light"
            name="user_email_unique_id"
            autocomplete="off"
            :readonly="isEmailReadonly || !!localForm.id"
            @focus="!localForm.id && (isEmailReadonly = false)"
            :error="getFieldError('email').value"
            required
          />
        </div>

        <!-- Telefone, CPF, Perfil e Status na mesma linha -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-3">
          <FormField
            id="phone"
            data-cy="user-form-phone"
            :label="t('entities.user.phone.label')"
            v-model:value="(localForm.phone ?? undefined)"
            type="phone"
            :phoneMask="'br_full'"
            placeholder="+55 (11) 97687-1674"
            theme="light"
            :error="getFieldError('phone').value"
          />
          <FormField
            id="cpf"
            data-cy="user-form-cpf"
            :label="t('entities.user.cpf.label')"
            type="cpf"
            v-model:value="(localForm.cpf ?? undefined)"
            placeholder="000.000.000-00"
            theme="light"
            :error="getFieldError('cpf').value"
            required
          />
          <FormField
            id="role_id"
            data-cy="user-form-role"
            :label="t('entities.user.role.label')"
            type="select"
            v-model:value="(localForm.role_id ?? undefined)"
            :options="roleOptions"
            :placeholder="t('entities.user.role.placeholder')"
            :error="getFieldError('role_id').value"
            :searchable="false"
            required
          />
          <FormField
            id="status"
            data-cy="user-form-status"
            :label="t('entities.user.status.label')"
            type="select"
            v-model:value="(localForm.status ?? undefined)"
            :options="statusOptions"
            :error="getFieldError('status').value"
            :searchable="false"
            required
          />
        </div>

        <!-- Data de Nascimento, Senha e Repetir Senha na mesma linha -->
        <div class="grid grid-cols-3 gap-3">
          <FormField
            id="birth_date"
            data-cy="user-form-birth-date"
            :label="t('entities.user.birthDate.label')"
            type="date-pt-br"
            v-model:value="(localForm.birth_date ?? undefined)"
            theme="light"
            :error="getFieldError('birth_date').value"
          />
          
          <template v-if="isSilentAttachCandidate">
            <div class="col-span-2 flex items-center p-2 bg-blue-50 border border-blue-100 rounded text-blue-600 text-sm">
              <span class="mr-2">ℹ️</span>
              {{ t('entities.user.silent_attach_credentials_info', 'Usuário já possui acesso. As credenciais atuais serão mantidas.') }}
            </div>
          </template>
          
          <template v-else>
            <FormField
              v-if="!editingEntity"
              id="password"
              data-cy="user-form-password"
              :label="t('entities.user.password.label')"
              type="password"
              v-model:value="(localForm.password ?? undefined)"
              :placeholder="t('entities.user.password.placeholder')"
              theme="light"
              name="user_password_unique_id"
              autocomplete="new-password"
              :readonly="isPasswordReadonly"
              @focusin="isPasswordReadonly = false"
              :error="getFieldError('password').value"
              required
            />
            <FormField
              v-else
              id="password"
              data-cy="user-form-password"
              :label="t('entities.user.password.label')"
              type="password"
              v-model:value="(localForm.password ?? undefined)"
              :placeholder="t('entities.user.passwordChange.placeholder')"
              theme="light"
              autocomplete="new-password"
            />
            <FormField
              v-if="!editingEntity"
              id="password_confirmation"
              data-cy="user-form-password-confirmation"
              :label="t('entities.user.passwordConfirmation.label')"
              type="password"
              v-model:value="(localForm.password_confirmation ?? undefined)"
              :placeholder="t('entities.user.passwordConfirmation.placeholder')"
              theme="light"
              autocomplete="new-password"
              :error="getFieldError('password_confirmation').value"
              required
            />
            <FormField
              v-else
              id="password_confirmation"
              data-cy="user-form-password-confirmation"
              :label="t('entities.user.passwordConfirmation.label')"
              type="password"
              v-model:value="(localForm.password_confirmation ?? undefined)"
              :placeholder="t('entities.user.passwordConfirmation.placeholder')"
              theme="light"
              autocomplete="new-password"
            />
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>

/* Corrigir altura e largura APENAS das senhas */
:deep(.grid.grid-cols-3 input[type="password"]) {
  height: 32px !important;
  min-height: 32px !important;
  width: 100% !important;
}

/* Solução para bug de autocomplete - campos com fundo branco */
:deep(input:-webkit-autofill),
:deep(input:-webkit-autofill:hover),
:deep(input:-webkit-autofill:focus),
:deep(input:-webkit-autofill:active) {
  -webkit-box-shadow: 0 0 0 30px transparent inset !important;
  -webkit-text-fill-color: #000 !important;
  background-color: transparent !important;
  background-image: none !important;
  transition: background-color 5000s ease-in-out 0s !important;
}

/* Remover fundo branco do telefone, senhas e email */
:deep(.field-input-light),
:deep(.field-input-light .ant-input),
:deep(.ant-input-affix-wrapper.field-input-light) {
  background-color: transparent !important;
}

/* Forçar transparência no wrapper do email */
:deep(.ant-input-affix-wrapper) {
  background-color: transparent !important;
}
</style>

<script lang="ts" setup>
import { ref, computed, watch, inject } from 'vue'
import { useI18n } from 'vue-i18n'
import FormField from '@components/forms/FormField.vue'
import { useListRoles } from '@/modules/roles/data/queries'
import { useBusinessesPage } from '@/modules/businesses/composables/useBusinessesPage'
import { useLookupsByType } from '@/modules/lookups/data/queries'
import type { FormErrorsState, FieldError } from '@/composables/useFormErrors'
import { useUserStatusOptions } from '@/modules/users/data/lookups'
import { useRoleOptions, useFilteredRoles } from '@/modules/roles/data/options'
import { useRolesCatalog } from '@/modules/roles/catalog/roles.store'
import { storeToRefs } from 'pinia'
import { pinia } from '@/stores'
import { useAuthStore } from '@stores/auth'
import { useEditingEntity } from '@composables/useEditingEntity'
import { getUserById, checkEmail as apiCheckEmail } from '@/modules/users/data/api'
import type { User } from '@/modules/users/domain/model'
import { Modal, message } from 'ant-design-vue'
import { useModal } from '@composables/useModal'

const { t } = useI18n()
const { editingEntity, setEditingEntity } = useEditingEntity()
const { setModalTitle, setModalSubtitle } = useModal()

const props = defineProps<{
  modelValue: User
  theme?: 'light' | 'dark'
}>()

const emit = defineEmits(['update:modelValue'])

const localForm = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value),
})

const formId = (id: string) => `user-form-${id}`
const isEmailReadonly = ref(true)
const isPasswordReadonly = ref(true)
const isSilentAttachCandidate = ref(false)

// Helper debounce function
function debounce<T extends (...args: any[]) => any>(fn: T, delay: number) {
  let timeoutId: ReturnType<typeof setTimeout>
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId)
    timeoutId = setTimeout(() => fn(...args), delay)
  }
}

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
  fromApiError: () => {},
  getAllErrors: () => [],
  getErrorSummary: () => ''
})

const validateField = inject('validateField', (field: string, value: any) => {})

// Debounced validators to prevent UI flickering and green/red clash during typing
const dValidateFullName = debounce((val) => validateField('full_name', val), 500)
const dValidateEmail = debounce((val) => validateField('email', val), 500)
const dValidateRole = debounce((val) => validateField('role_id', val), 500)
const dValidateCpf = debounce((val) => validateField('cpf', val), 500)
const dValidatePhone = debounce((val) => validateField('phone', val), 500)
const dValidateBirthDate = debounce((val) => validateField('birth_date', val), 500)
const dValidatePassword = debounce((val) => validateField('password', val), 500)
const dValidatePasswordConf = debounce((val) => validateField('password_confirmation', val), 500)
const dValidateStatus = debounce((val) => validateField('status', val), 500)

// Real-time validation watchers
watch(() => localForm.value.full_name, dValidateFullName)
watch(() => localForm.value.email, dValidateEmail)
watch(() => localForm.value.role_id, dValidateRole)
watch(() => localForm.value.cpf, dValidateCpf)
watch(() => localForm.value.phone, dValidatePhone)
watch(() => localForm.value.birth_date, dValidateBirthDate)
watch(() => localForm.value.password, dValidatePassword)
watch(() => localForm.value.password_confirmation, dValidatePasswordConf)
watch(() => localForm.value.status, dValidateStatus)

// Computed para obter erros de cada campo
const getFieldError = (field: string) => computed(() => formErrors.getError(field))

// --- Email Check Logic ---
const checkEmail = async (email: string) => {
  if (!email || !email.includes('@')) return

  // Skip if editing existing entity
  if (editingEntity.value) return

  try {
    const data = await apiCheckEmail(email)

    if (data.status === 'conflict') {
      // User exists in tenant
      isSilentAttachCandidate.value = false
      if (data.can_view) {
        Modal.confirm({
          title: t('entities.user.email_conflict.title', 'Usuário já existe'),
          content: t('entities.user.email_conflict.content_view', 'Este email já está cadastrado neste tenant. Deseja carregar os dados deste usuário?'),
          okText: t('common.actions.load', 'Carregar'),
          cancelText: t('common.actions.cancel', 'Cancelar'),
          onOk: async () => {
            try {
              // Carrega os dados do usuário usando o padrão de catálogo/API
              // Como users não têm business_id direto na tabela users, passamos o businessId atual para contexto
              const user = await getUserById(businessId.value || 0, data.user_id)
              
              // Define a entidade de edição, o que acionará o watch no useUserForm
              // e mudará o estado do formulário para edição
              setEditingEntity(user)
              setModalTitle(t('entities.user.edit_title', 'Editar Usuário'))
              setModalSubtitle(t('entities.user.edit_subtitle', 'Alterar dados cadastrais'))
            } catch (error) {
              console.error('Failed to load user for editing', error)
              Modal.error({
                title: t('common.error'),
                content: t('errors.load_user_failed', 'Falha ao carregar dados do usuário.')
              })
            }
          }
        })
      } else {
        Modal.warning({
          title: t('entities.user.email_conflict.title', 'Usuário já existe'),
          content: t('entities.user.email_conflict.content_no_view', 'Este email já está em uso por outro usuário neste tenant e você não tem permissão para visualizá-lo. Por favor, utilize outro email.'),
          okText: t('common.actions.ok', 'OK'),
        })
        formErrors.setError('email', t('validation.unique', { attribute: 'email' }))
      }
    } else if (data.exists && data.status === 'available') {
       // Silent Attach Candidate: User exists globally but not in this tenant
       isSilentAttachCandidate.value = true
       message.info(t('entities.user.silent_attach_info', 'Usuário já cadastrado na plataforma. Será vinculado à sua clínica com as credenciais existentes.'))
       
       // Fill dummy password to bypass frontend validation (backend ignores it for existing users)
       localForm.value.password = 'SilentAttach123!'
       localForm.value.password_confirmation = 'SilentAttach123!'
       
       // Clear any email errors
       const currentError = formErrors.getError('email')
       if (currentError === t('validation.unique', { attribute: 'email' })) {
          formErrors.clearError('email')
       }
    } else {
       // Status available (globally or completely new)
       isSilentAttachCandidate.value = false
       
       // Clear error if it was set by this check
       const currentError = formErrors.getError('email')
       if (currentError === t('validation.unique', { attribute: 'email' })) {
          formErrors.clearError('email')
       }
       
       // Clear dummy passwords if they were set
       if (localForm.value.password === 'SilentAttach123!') {
         localForm.value.password = ''
         localForm.value.password_confirmation = ''
       }
    }
  } catch (error) {
    console.error('Error checking email', error)
  }
}

const debouncedCheckEmail = debounce(checkEmail, 500)

watch(() => localForm.value.email, (newEmail) => {
  debouncedCheckEmail(newEmail)
})
// -------------------------

// Obtém businessId para buscar roles
// ⚠️ NOTA: business_id vem do auth.user (injetado pelo middleware para contexto de sessão)
const auth = useAuthStore(pinia)
const { businessId } = storeToRefs(auth)
const isAdminSaas = computed(() => {
  const userRole = auth.user?.role || auth.membership?.role || null
  return userRole === 'admin-saas'
})

// Busca opções de status dinamicamente
const statusQuery = useUserStatusOptions('value')
const statusOptions = computed(() => {
  const data = statusQuery.data?.value
  if (Array.isArray(data) && data.length > 0) {
    return data
  }
  
  // Fallback options in case lookups are not loaded yet or fail
  // This ensures the dropdown is never empty
  return [
    { value: 'active', label: t('lookups.user_status.active', 'Ativo') },
    { value: 'inactive', label: t('lookups.user_status.inactive', 'Inativo') },
    { value: 'blocked', label: t('lookups.user_status.blocked', 'Bloqueado') },
    { value: 'suspended', label: t('lookups.user_status.suspended', 'Suspenso') }
  ]
})

// Busca opções de role via query e catálogo
const rolesParams = computed(() => ({
  search: '',
  page: 1,
  per_page: 100,
  filters: {}
}))
const rolesQuery = useListRoles(businessId.value || 1, rolesParams)

const filteredRoles = useFilteredRoles()

const roleOptions = computed(() => {
  // Primeiro tenta usar dados do catálogo via hook filtrado
  if (filteredRoles.value.length > 0) {
    return filteredRoles.value.map((role: any) => ({
      value: role.id || role.role_id,
      label: role.role_name,
      id: role.id || role.role_id,
      description: role.description
    }))
  }

  // Se catálogo vazio, tenta usar dados do query
  const queryData = rolesQuery.data?.value
  const queryRows = queryData?.rows || []

  // ... (fallback logic kept for safety, though catalog should cover it)
  // ...


  if (Array.isArray(queryRows) && queryRows.length > 0) {
    return queryRows
      .filter((role: any) => {
        // Filtra roles admin-saas se o usuário não for admin-saas
        // Verifica explicitamente por 1, true ou '1' ou pelo slug
        const isRoleAdminSaas = role?.is_admin_saas === true || role?.is_admin_saas === 1 || role?.is_admin_saas === '1' || role?.slug === 'admin-saas'
        if (!isAdminSaas.value && isRoleAdminSaas) {
          return false
        }
        return role?.slug && role?.role_name
      })
      .map((role: any) => ({
        value: role.id || role.role_id,
        label: role.role_name,
        id: role.id || role.role_id,
        description: role.description
      }))
      .sort((a, b) => a.label.localeCompare(b.label))
  }

  return []
})
</script>
