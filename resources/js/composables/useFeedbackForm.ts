import { reactive, ref } from 'vue'
import type { Ref } from 'vue'
import { getJSON, postJSON } from '@services/http'

export interface FeedbackOption {
  value: number
  label: string
}

export interface FeedbackForm {
  user_patient_id: number | null
  nps_score: number | null
  rating: number | null
  comment: string
  is_complaint: boolean
}

/**
 * Estado e ações do formulário de registro de feedback do paciente.
 * Carrega os pacientes do tenant e envia para `POST /api/v1/patient-feedbacks`
 * (o cliente http já prefixa `/api` via baseURL).
 */
export function useFeedbackForm(businessId: Ref<number>, businessUnitId: Ref<number>) {
  const form = reactive<FeedbackForm>({
    user_patient_id: null,
    nps_score: null,
    rating: null,
    comment: '',
    is_complaint: false,
  })

  const patients = ref<FeedbackOption[]>([])
  const loadingPatients = ref(false)
  const saving = ref(false)
  const error = ref<string | null>(null)

  async function loadPatients(): Promise<void> {
    loadingPatients.value = true
    try {
      const body = await getJSON('/v1/patients/sync', { params: { business_id: businessId.value } })
      const rows: any[] = body?.data ?? []
      patients.value = rows.map((p) => ({
        value: Number(p.user_patient_id ?? p.id),
        label: p.name || p.full_name || p.email || `#${p.user_patient_id ?? p.id}`,
      }))
    } catch (e: any) {
      error.value = e?.response?.data?.message || e?.message || 'Erro ao carregar pacientes'
    } finally {
      loadingPatients.value = false
    }
  }

  function reset(): void {
    form.user_patient_id = null
    form.nps_score = null
    form.rating = null
    form.comment = ''
    form.is_complaint = false
    error.value = null
  }

  /**
   * Valida e envia o feedback. Retorna `true` em caso de sucesso.
   */
  async function submit(): Promise<boolean> {
    error.value = null
    if (!form.user_patient_id) {
      error.value = 'Selecione o paciente.'
      return false
    }
    if (form.nps_score === null && form.rating === null) {
      error.value = 'Informe o NPS ou a avaliação.'
      return false
    }

    saving.value = true
    try {
      await postJSON('/v1/patient-feedbacks', {
        business_id: businessId.value,
        business_unit_id: businessUnitId.value,
        user_patient_id: form.user_patient_id,
        nps_score: form.nps_score,
        rating: form.rating,
        comment: form.comment || null,
        is_complaint: form.is_complaint,
      })
      reset()
      return true
    } catch (e: any) {
      error.value = e?.response?.data?.message || e?.message || 'Erro ao salvar feedback'
      return false
    } finally {
      saving.value = false
    }
  }

  return { form, patients, loadingPatients, saving, error, loadPatients, submit, reset }
}
