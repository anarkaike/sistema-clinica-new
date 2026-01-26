import { ref, watch, Ref } from 'vue'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import { User } from '../domain/model'
import { CreateUserInputFrontend, UpdateUserInputFrontend } from '../domain/validation'
import { useCreateUser, useUpdateUser } from '../data/queries'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { useFormErrors } from '@/composables/useFormErrors'
import { useValidationNotification } from '@/composables/useValidationNotification'
import { useEditingEntity } from '@/composables/useEditingEntity'

export function useUserForm(emit: (event: 'close', ...args: any[]) => void) {
  const { t } = useI18n()
  const auth = useAuthStore(pinia)
  const { businessId } = storeToRefs(auth)
  const { editingEntity, clearEditingEntity } = useEditingEntity()
  
  const createMutation = useCreateUser()
  const updateMutation = useUpdateUser()
  
  const formErrors = useFormErrors()
  const validationNotification = useValidationNotification()

  const form = ref<User>({
      id: 0,
      business_id: businessId.value || 0,
      name: '',
      email: '',
      password: '',
      password_confirmation: '',
      phone: null,
      full_name: null,
      cpf: null,
      birth_date: '',
      avatar_url: null,
      is_active: true,
      status: 'active',
      role: null,
      membership: null,
    })

  const resetForm = (user: any | null) => {
    if (user) {
      // Tentar obter dados do membership primeiro (estrutura correta da API)
      const membership = user.membership || {}
      
      // Normalizar role para ID
      let roleValue = membership.role_id || user.role_id || user.role
      if (typeof roleValue === 'object' && roleValue !== null) {
        roleValue = roleValue.id || roleValue.role_id
      }

      // Normalizar status
      let statusValue = membership.status || user.status
      if (typeof statusValue === 'object' && statusValue !== null) {
        statusValue = statusValue.value || statusValue.id
      }

      form.value = {
        ...user,
        id: Number(user?.id ?? 0),
        role: roleValue,
        status: statusValue,
        // Force reset passwords on edit
        password: '',
        password_confirmation: '',
      } as User
    } else {
      form.value = {
        id: 0,
        business_id: businessId.value || 0,
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
        phone: null,
        full_name: null,
        cpf: null,
        birth_date: '',
        avatar_url: null,
        is_active: true,
        status: 'active',
        role: null,
        membership: null,
      } as User
    }
    formErrors.clearAll()
  }

  watch(editingEntity, (user) => {
    resetForm(user)
  }, { immediate: true, deep: true })

  // Sync is_active when status changes
  watch(() => form.value.status, (newStatus) => {
    form.value.is_active = newStatus === 'active'
  })

  const normalizeForm = () => {
    const normalized: any = {
      ...form.value,
      business_id: businessId.value || 0
    }

    // Sync is_active based on status
    if (normalized.status) {
      normalized.is_active = normalized.status === 'active'
    }
    
    // Extrai o primeiro nome para o campo name se estiver vazio
    if (typeof normalized.full_name === 'string' && (!normalized.name || normalized.name.trim().length === 0)) {
      const trimmed = normalized.full_name.trim()
      normalized.name = trimmed ? trimmed.split(/\s+/)[0] : ''
    }
    
    if (normalized.phone === '') normalized.phone = null
    if (normalized.cpf === '') normalized.cpf = null
    
    // Ensure password_confirmation is at least empty string if undefined (for validation)
    if (normalized.password_confirmation === undefined) normalized.password_confirmation = ''

    return normalized
  }

  const submit = async () => {
    formErrors.clearAll()
    const normalized = normalizeForm()

    // Frontend Validation (Zod)
    try {
      if (editingEntity.value) {
        UpdateUserInputFrontend.parse(normalized)
      } else {
        CreateUserInputFrontend.parse(normalized)
      }
    } catch (error: any) {
      console.error('Validation/Submission Error:', error) // Debug log
      if (error?.issues) {
        formErrors.fromZodError(error)
        const allErrors = formErrors.getAllErrors()
        validationNotification.showValidationErrors(allErrors, {
          title: 'Erro de Validação',
          persistent: true
        })
        return
      }
      console.error('Unexpected validation error', error)
      return
    }

    // Prepare Payload
    const payload: any = { ...normalized }

    if (typeof payload.full_name === 'string' && (!payload.name || payload.name.trim().length === 0)) {
      const trimmed = payload.full_name.trim()
      payload.name = trimmed ? trimmed.split(/\s+/)[0] : ''
    }

    if (typeof payload.cpf === 'string') {
      const digitsOnly = payload.cpf.replace(/\D/g, '')
      payload.cpf = digitsOnly.length ? digitsOnly : null
    }
    
    if (typeof payload.phone === 'string') {
      const digitsOnly = payload.phone.replace(/\D/g, '')
      payload.phone = digitsOnly.length ? digitsOnly : null
    }

    // Remove password confirmation
    delete payload.password_confirmation

    // Remove empty password if editing
    if (editingEntity.value && !payload.password) {
      delete payload.password
    }

    try {
      if (editingEntity.value) {
        await updateMutation.mutateAsync({ id: Number(editingEntity.value.id), payload })
      } else {
        await createMutation.mutateAsync(payload)
      }
      
      emit('close')
      clearEditingEntity()
      
    } catch (error: any) {
      // API Error Handling
      formErrors.fromApiError(error)
      const allErrors = formErrors.getAllErrors()
      
      if (allErrors.length > 0) {
        const title = editingEntity.value 
          ? 'Não foi possível atualizar o usuário' 
          : 'Não foi possível criar o usuário'
          
        validationNotification.showValidationErrors(allErrors, {
          title,
          persistent: true
        })
      }
    }
  }

  return {
    form,
    formErrors,
    submit,
    resetForm,
    editingEntity // expose for usage in template
  }
}
