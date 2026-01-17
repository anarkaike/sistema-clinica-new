import { getJSON, getJSONNoCache, postJSON } from '@services/http'
import type { PatientFeedback } from '../domain/model'
import { PatientFeedbackSchema, CreatePatientFeedbackInput } from '../domain/validation'

const BASE_PATH = '/v1/patient-feedbacks'

export async function listPatientFeedbacks(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { business_id, search, page, per_page, filters } = params || {}
  const flat: Record<string, any> = { business_id, ...(filters || {}) }
  if (search) flat.search = search
  if (page) flat.page = page
  if (per_page) flat.limit = per_page
  const data = await getJSON(BASE_PATH, { params: flat })
  const rows = (data?.data || []).map((e: any) => PatientFeedbackSchema.parse({ ...e, id: e.patient_feedback_id || e.id })) as PatientFeedback[]
  return { feedbacks: rows, meta: data?.meta || {} }
}

export async function listPatientFeedbacksNoCache(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { business_id, search, page, per_page, filters } = params || {}
  const flat: Record<string, any> = { business_id, ...(filters || {}) }
  if (search) flat.search = search
  if (page) flat.page = page
  if (per_page) flat.limit = per_page
  const data = await getJSONNoCache(BASE_PATH, { params: flat })
  const rows = (data?.data || []).map((e: any) => PatientFeedbackSchema.parse({ ...e, id: e.patient_feedback_id || e.id })) as PatientFeedback[]
  return { feedbacks: rows, meta: data?.meta || {} }
}

export async function getPatientFeedbackById(business_id: number, id: number) {
  const data = await getJSON(`${BASE_PATH}/${id}`, { params: { business_id } })
  const feedback = data?.data || data
  return PatientFeedbackSchema.parse({ ...feedback, id: feedback.patient_feedback_id || feedback.id }) as PatientFeedback
}

export async function createPatientFeedback(payload: any) {
  const parsed = CreatePatientFeedbackInput.parse(payload)
  const data = await postJSON(BASE_PATH, parsed)
  const feedback = data?.data || data
  return PatientFeedbackSchema.parse({ ...feedback, id: feedback.patient_feedback_id || feedback.id }) as PatientFeedback
}
