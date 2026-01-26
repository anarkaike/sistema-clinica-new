import { ref, watch } from 'vue'
import { storeToRefs } from 'pinia'
import { useI18n } from 'vue-i18n'
import type { Appointment } from '../domain/model'
import { CreateAppointmentInput, UpdateAppointmentInput } from '../domain/validation'
import { useCreateAppointment, useUpdateAppointment } from '../data/queries'
import { useAuthStore } from '@stores/auth'
import { pinia } from '@/stores'
import { useFormErrors } from '@/composables/useFormErrors'
import { useValidationNotification } from '@/composables/useValidationNotification'
import { useEditingEntity } from '@/composables/useEditingEntity'
import { successT } from '@/components/ui/notify-i18n'

export function useAppointmentForm(emit: (event: 'close', ...args: any[]) => void) {
  const { t } = useI18n()
  const auth = useAuthStore(pinia)
  const { businessId } = storeToRefs(auth)
  const { editingEntity, clearEditingEntity } = useEditingEntity()
  
  const createMutation = useCreateAppointment()
  const updateMutation = useUpdateAppointment()
  
  const formErrors = useFormErrors()
  const validationNotification = useValidationNotification()

  const defaultForm: Appointment = {
    id: 0,
    business_id: businessId.value || 0,
    start_time: '',
    end_time: '',
    status_lookup_id: null,
    source: null,
    notes_private: '',
    notes_public: '',
    service_id: null,
    user_id: null,
    user_patient_id: null,
  }

  const form = ref<Appointment>({ ...defaultForm })

  const resetForm = (entity: any | null) => {
    if (entity) {
      form.value = {
        ...defaultForm,
        ...entity,
        id: Number(entity?.id ?? 0),
        // Ensure dates are strings or handle conversions if needed
      } as Appointment
    } else {
      form.value = {
        ...defaultForm,
        business_id: businessId.value || 0,
      } as Appointment
    }
    formErrors.clearAll()
  }

  watch(editingEntity, (entity) => {
    resetForm(entity)
  }, { immediate: true, deep: true })

  const validateField = (field: string, value: any) => {
    try {
      const schema = editingEntity.value ? UpdateAppointmentInput : CreateAppointmentInput
      // @ts-ignore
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

  const fieldOrder = [
    'start_time',
    'end_time',
    'status_lookup_id',
    'source',
    'notes_private',
    'notes_public'
  ]

  const sortErrors = (errors: any[]) => {
    return [...errors].sort((a, b) => {
      const indexA = fieldOrder.indexOf(a.field)
      const indexB = fieldOrder.indexOf(b.field)
      if (indexA !== -1 && indexB !== -1) return indexA - indexB
      if (indexA !== -1) return -1
      if (indexB !== -1) return 1
      return 0
    })
  }

  const submit = async () => {
    formErrors.clearAll()
    const payload = { ...form.value }

    // Frontend Validation (Zod)
    try {
      if (editingEntity.value) {
        UpdateAppointmentInput.parse(payload)
      } else {
        CreateAppointmentInput.parse(payload)
      }
    } catch (error: any) {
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

    try {
      if (editingEntity.value) {
        await updateMutation.mutateAsync({ id: Number(editingEntity.value.id), payload })
      } else {
        await createMutation.mutateAsync(payload)
      }
      
      successT('components.notifications.saved', 'components.notifications.savedDesc')

      emit('close')
      clearEditingEntity()
      
    } catch (error: any) {
      formErrors.fromApiError(error)
      const allErrors = sortErrors(formErrors.getAllErrors())
      
      if (allErrors.length > 0) {
        const title = editingEntity.value 
          ? 'Não foi possível atualizar o agendamento' 
          : 'Não foi possível criar o agendamento'
          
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
    editingEntity
  }
}
