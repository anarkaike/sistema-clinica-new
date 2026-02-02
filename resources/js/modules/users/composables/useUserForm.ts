import { ref, watch, Ref } from 'vue'
import dayjs from 'dayjs'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import { User } from '../domain/model'
import { CreateUserInputFrontend, UpdateUserInputFrontend } from '../domain/validation'
import { useCreateUser, useUpdateUser } from '../data/queries'
import { useSaveWorkSchedules } from '../data/useWorkSchedules'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { useFormErrors } from '@/composables/useFormErrors'
import { useValidationNotification } from '@/composables/useValidationNotification'
import { useEditingEntity } from '@/composables/useEditingEntity'
import { successT } from '@/components/ui/notify-i18n'

export function useUserForm(emit: (event: 'close', ...args: any[]) => void) {
  const { t } = useI18n()
  const auth = useAuthStore(pinia)
  const { businessId } = storeToRefs(auth)
  const { editingEntity, clearEditingEntity } = useEditingEntity()

  const createMutation = useCreateUser()
  const updateMutation = useUpdateUser()
  const saveWorkSchedules = useSaveWorkSchedules()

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
    role_id: null,
    membership: null,
    work_schedules: [],
  })

  const resetForm = (user: any | null) => {
    if (user) {
      // Tentar obter dados do membership primeiro (estrutura correta da API)
      const membership = user.membership || {}

      // Normalizar role_id para ID
      let roleValue = membership.role_id || user.role_id
      if (typeof roleValue === 'object' && roleValue !== null) {
        roleValue = roleValue.id || roleValue.role_id
      }

      // Normalizar status
      let statusValue = membership.status || user.status
      if (typeof statusValue === 'object' && statusValue !== null) {
        statusValue = statusValue.value || statusValue.id
      }

      // Fallback: se status estiver vazio ou não mapeado, inferir pelo is_active
      if (!statusValue && typeof user.is_active === 'boolean') {
        statusValue = user.is_active ? 'active' : 'inactive'
      }

      form.value = {
        ...user,
        id: Number(user?.id ?? 0),
        role_id: roleValue,
        status: statusValue,
        // Force reset passwords on edit
        password: '',
        password_confirmation: '',
        work_schedules: user.work_schedules || [],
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
        role_id: null,
        membership: null,
        work_schedules: [],
      } as User
    }
    formErrors.clearAll()
  }

  watch(editingEntity, (user) => {
    resetForm(user)
  }, { immediate: true })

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

    // Extrai o primeiro nome para o campo name (usado para exibição curta/iniciais)
    // Sempre atualiza se tiver full_name, pois o name não é editável no form
    if (typeof normalized.full_name === 'string' && normalized.full_name.trim().length > 0) {
      const trimmed = normalized.full_name.trim()
      normalized.name = trimmed.split(/\s+/)[0]
    }

    if (normalized.phone === '') normalized.phone = null
    if (normalized.cpf === '') normalized.cpf = null

    // Ensure password_confirmation is at least empty string if undefined (for validation)
    if (normalized.password_confirmation === undefined) normalized.password_confirmation = ''

    return normalized
  }

  const normalizeTimeValue = (value: any) => {
    if (!value) return null
    if (typeof value === 'string') {
      const parsed = dayjs(value, ['HH:mm', 'HH:mm:ss'], true)
      if (parsed.isValid()) return parsed.format('HH:mm')
      const fallback = dayjs(value)
      return fallback.isValid() ? fallback.format('HH:mm') : null
    }
    if (typeof value === 'object' && typeof value.format === 'function') {
      const formatted = value.format('HH:mm')
      return formatted || null
    }
    return null
  }

  const normalizeWorkSchedules = (input: any) => {
    if (!Array.isArray(input)) return []
    return input.map((item) => {
      const dayOfWeek = Number(item?.day_of_week ?? item?.dayOfWeek ?? item?.day)
      const periodType = item?.period_type ?? item?.periodType
      const startTime = normalizeTimeValue(item?.start_time ?? item?.startTime ?? item?.start)
      const endTime = normalizeTimeValue(item?.end_time ?? item?.endTime ?? item?.end)
      if (!dayOfWeek || !periodType || !startTime || !endTime) return null
      return {
        user_id: Number(item?.user_id ?? 0),
        day_of_week: dayOfWeek,
        period_type: String(periodType).slice(0, 20),
        start_time: startTime,
        end_time: endTime
      }
    }).filter(Boolean) as any[]
  }

  const validateField = (field: string, value: any) => {
    try {
      const schema = editingEntity.value ? UpdateUserInputFrontend : CreateUserInputFrontend
      // Use pick to validate only the specific field
      // @ts-ignore - Zod pick with dynamic key
      const fieldSchema = schema.pick({ [field]: true })
      const result = fieldSchema.safeParse({ [field]: value })

      if (result.success) {
        formErrors.clearError(field)
      } else {
        const formatted = result.error.format()
        // @ts-ignore
        if (formatted[field] && formatted[field]._errors && formatted[field]._errors.length > 0) {
          // @ts-ignore
          formErrors.setError(field, formatted[field]._errors[0])
        }
      }
    } catch (e) {
      // Ignore errors for fields not in schema
    }
  }

  // Define the order of fields as they appear in the UI
  const fieldOrder = [
    'full_name',
    'email',
    'phone',
    'cpf',
    'role_id',
    'status',
    'birth_date',
    'password',
    'password_confirmation'
  ]

  const sortErrors = (errors: any[]) => {
    return [...errors].sort((a, b) => {
      const indexA = fieldOrder.indexOf(a.field)
      const indexB = fieldOrder.indexOf(b.field)

      // If both fields are in the order list, compare indices
      if (indexA !== -1 && indexB !== -1) {
        return indexA - indexB
      }

      // If only A is in the list, it comes first
      if (indexA !== -1) return -1

      // If only B is in the list, it comes first
      if (indexB !== -1) return 1

      // If neither is in the list, keep original order
      return 0
    })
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
        const allErrors = sortErrors(formErrors.getAllErrors())
        validationNotification.showValidationErrors(allErrors, {
          title: 'Revise o Formulário',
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

    // Remove empty password if editing (and confirmation too)
    if (editingEntity.value && !payload.password) {
      delete payload.password
      delete payload.password_confirmation
    }

    try {
      let savedUserId = 0
      
      if (editingEntity.value) {
        // editingEntity is an object (User), so we need to access its ID
        // If it was just an ID, Number() would work, but here it's safer to check
        const entity = editingEntity.value as any
        savedUserId = Number(entity.id || entity)
      }

      // Normalize work schedules before sending (Nested Resources Pattern)
      if (payload.work_schedules) {
        payload.work_schedules = normalizeWorkSchedules(payload.work_schedules)
      }

      if (editingEntity.value) {
        await updateMutation.mutateAsync({ id: savedUserId, payload })
      } else {
        const newUser = await createMutation.mutateAsync(payload)
        savedUserId = newUser.id
      }

      // Work schedules are now processed automatically by the backend (Nested Resources Pattern)
      // No need for separate API call

      successT('components.notifications.saved', 'components.notifications.savedDesc')

      emit('close')
      clearEditingEntity()

    } catch (error: any) {
      // API Error Handling
      formErrors.fromApiError(error)
      const allErrors = sortErrors(formErrors.getAllErrors())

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
    validateField,
    editingEntity // expose for usage in template
  }
}
