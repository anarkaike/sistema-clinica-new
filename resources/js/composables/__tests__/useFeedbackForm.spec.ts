import { describe, it, expect, vi, beforeEach } from 'vitest'
import { ref } from 'vue'

const getJSON = vi.fn()
const postJSON = vi.fn()
vi.mock('@services/http', () => ({
  getJSON: (...a: any[]) => getJSON(...a),
  postJSON: (...a: any[]) => postJSON(...a),
}))

import { useFeedbackForm } from '@composables/useFeedbackForm'

const businessId = ref(7)
const businessUnitId = ref(3)

describe('useFeedbackForm', () => {
  beforeEach(() => {
    getJSON.mockReset()
    postJSON.mockReset()
  })

  it('loads patients and maps them to options', async () => {
    getJSON.mockResolvedValueOnce({ data: [
      { id: 10, name: 'Ana' },
      { user_patient_id: 11, full_name: 'Bruno' },
      { id: 12, email: 'c@x.com' },
    ] })
    const { patients, loadPatients } = useFeedbackForm(businessId, businessUnitId)

    await loadPatients()

    expect(getJSON).toHaveBeenCalledWith('/v1/patients/sync', { params: { business_id: 7 } })
    expect(patients.value).toEqual([
      { value: 10, label: 'Ana' },
      { value: 11, label: 'Bruno' },
      { value: 12, label: 'c@x.com' },
    ])
  })

  it('requires a patient before submitting', async () => {
    const { form, submit, error } = useFeedbackForm(businessId, businessUnitId)
    form.nps_score = 9

    expect(await submit()).toBe(false)
    expect(error.value).toBe('Selecione o paciente.')
    expect(postJSON).not.toHaveBeenCalled()
  })

  it('requires nps or rating before submitting', async () => {
    const { form, submit, error } = useFeedbackForm(businessId, businessUnitId)
    form.user_patient_id = 10

    expect(await submit()).toBe(false)
    expect(error.value).toBe('Informe o NPS ou a avaliação.')
    expect(postJSON).not.toHaveBeenCalled()
  })

  it('submits the feedback payload and resets on success', async () => {
    postJSON.mockResolvedValueOnce({ data: { patient_feedback_id: 1 } })
    const { form, submit } = useFeedbackForm(businessId, businessUnitId)
    form.user_patient_id = 10
    form.nps_score = 9
    form.rating = 5
    form.comment = 'Ótimo'
    form.is_complaint = false

    const ok = await submit()

    expect(ok).toBe(true)
    expect(postJSON).toHaveBeenCalledWith('/v1/patient-feedbacks', {
      business_id: 7,
      business_unit_id: 3,
      user_patient_id: 10,
      nps_score: 9,
      rating: 5,
      comment: 'Ótimo',
      is_complaint: false,
    })
    expect(form.user_patient_id).toBeNull()
    expect(form.comment).toBe('')
  })

  it('captures the error message on failure', async () => {
    postJSON.mockRejectedValueOnce({ response: { data: { message: 'Falhou' } } })
    const { form, submit, error } = useFeedbackForm(businessId, businessUnitId)
    form.user_patient_id = 10
    form.rating = 4

    expect(await submit()).toBe(false)
    expect(error.value).toBe('Falhou')
  })
})
