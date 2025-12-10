import { createEntityApi } from '../../../common/api/entityApiFactory'
import { PatientSchema } from '../domain/validation'

const api = createEntityApi({
  basePath: '/patients',
  syncPath: '/v1/patients/sync',
  normalizeListItem: (e: any) => PatientSchema.parse({ id: e?.id ?? e?.user_patient_id, ...e }),
  normalizeById: (e: any) => PatientSchema.parse({ id: e?.id ?? e?.user_patient_id, ...e })
})

export async function listPatients(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { items, meta } = await api.list(params)
  return { patients: items, meta }
}

export async function listPatientsNoCache(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { items, meta } = await api.listNoCache(params)
  return { patients: items, meta }
}

export async function getPatientById(business_id: number, id: number) { return await api.getById(business_id, id) }
export async function createPatient(payload: any) { return await api.create(payload) }
export async function updatePatient(id: number, payload: any) { return await api.update(id, payload) }
export async function removePatient(id: number) { return await api.remove(id) }
export async function syncDelta(params: { business_id: number; updated_since?: string; exclude_ids?: number[] }) { return await api.syncDelta(params) }
