import { createEntityApi } from '@common/api/entityApiFactory'
import { PatientSchema, CreatePatientInput, UpdatePatientInput } from '../domain/validation'
import type { Patient } from '../domain/model'

const api = createEntityApi({
  basePath: '/api/v1/patients',
  syncPath: '/api/v1/patients/sync',
  normalizeListItem: (e: any, business_id: number) => {
    const normalized = {
      id: e?.id ?? e?.user_patient_id,
      user_id: e?.user_id,
      business_id: business_id || e?.business_id,
      // Campos do user
      name: e?.name,
      full_name: e?.full_name,
      email: e?.email,
      phone: e?.phone,
      cpf: e?.cpf,
      birth_date: e?.birth_date,
      avatar_url: e?.avatar_url,
      is_active: e?.is_active,
      initials: e?.initials,
      // Campos específicos de user_patients
      emergency_contact_name: e?.emergency_contact_name,
      emergency_contact_phone: e?.emergency_contact_phone,
      notes_private: e?.notes_private,
      notes_public: e?.notes_public,
      origin: e?.origin,
      origin_lookup_id: e?.origin_lookup_id,
      // Endereço
      address_street: e?.address_street,
      address_number: e?.address_number,
      address_complement: e?.address_complement,
      address_neighborhood: e?.address_neighborhood,
      address_city: e?.address_city,
      address_state: e?.address_state,
      address_zip_code: e?.address_zip_code,
      // Timestamps
      created_at: e?.created_at,
      updated_at: e?.updated_at,
      deleted_at: e?.deleted_at,
    }
    return PatientSchema.parse(normalized) as Patient
  },
  normalizeById: (e: any, business_id: number) => {
    const normalized = {
      id: e?.id ?? e?.user_patient_id,
      user_id: e?.user_id,
      business_id: business_id || e?.business_id,
      // Campos do user
      name: e?.name,
      full_name: e?.full_name,
      email: e?.email,
      phone: e?.phone,
      cpf: e?.cpf,
      birth_date: e?.birth_date,
      avatar_url: e?.avatar_url,
      is_active: e?.is_active,
      initials: e?.initials,
      // Campos específicos de user_patients
      emergency_contact_name: e?.emergency_contact_name,
      emergency_contact_phone: e?.emergency_contact_phone,
      notes_private: e?.notes_private,
      notes_public: e?.notes_public,
      origin: e?.origin,
      origin_lookup_id: e?.origin_lookup_id,
      // Endereço
      address_street: e?.address_street,
      address_number: e?.address_number,
      address_complement: e?.address_complement,
      address_neighborhood: e?.address_neighborhood,
      address_city: e?.address_city,
      address_state: e?.address_state,
      address_zip_code: e?.address_zip_code,
      // Timestamps
      created_at: e?.created_at,
      updated_at: e?.updated_at,
      deleted_at: e?.deleted_at,
    }
    return PatientSchema.parse(normalized) as Patient
  },
})

export async function listPatients(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { items, meta } = await api.list(params)
  return { patients: items as Patient[], meta }
}

export async function listPatientsNoCache(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { items, meta } = await api.listNoCache(params)
  return { patients: items as Patient[], meta }
}

export async function getPatientById(business_id: number, id: number) {
  const patient = await api.getById(business_id, id)
  return patient as Patient
}

export async function createPatient(payload: any) {
  const parsed = CreatePatientInput.parse(payload)
  const data = await api.create(parsed)
  return PatientSchema.parse(data) as Patient
}

export async function updatePatient(id: number, payload: any) {
  const parsed = UpdatePatientInput.parse(payload)
  const data = await api.update(id, parsed)
  return PatientSchema.parse({ ...data }) as Patient
}

export async function removePatient(id: number) {
  await api.remove(id)
  return { id }
}

export async function syncDelta(params: { business_id: number; updated_since?: string; exclude_ids?: number[] }) {
  const { changed, deleted, serverTime } = await api.syncDelta(params)
  const normalized = (changed || []).map((p: any) => PatientSchema.parse(p)) as Patient[]
  const tombstones = (deleted || []).map((d: any) => ({ id: Number(d.id), deleted_at: d.deleted_at }))
  return { changed: normalized, deleted: tombstones, serverTime }
}
