import { createEntityApi } from '@common/api/entityApiFactory'
import { AppointmentSchema, CreateAppointmentInput, UpdateAppointmentInput } from '../domain/validation'

const api = createEntityApi({
  basePath: '/v1/appointments',
  syncPath: '/v1/appointments/sync',
  normalizeListItem: (e: any, business_id: number) => AppointmentSchema.parse({ id: e?.id ?? e?.appointment_id, business_id, ...e }),
  normalizeById: (e: any, business_id: number) => AppointmentSchema.parse({ id: e?.id ?? e?.appointment_id, business_id, ...e })
})

export async function listAppointments(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { items, meta } = await api.list(params)
  return { appointments: items, meta }
}

export async function listAppointmentsNoCache(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
  const { items, meta } = await api.listNoCache(params)
  return { appointments: items, meta }
}

export async function getAppointmentById(business_id: number, id: number) {
  return await api.getById(business_id, id)
}

export async function createAppointment(payload: any) {
  const parsed = CreateAppointmentInput.parse(payload)
  const data = await api.create(parsed)
  return AppointmentSchema.parse({ business_id: parsed.business_id, ...data })
}

export async function updateAppointment(id: number, payload: any) {
  const parsed = UpdateAppointmentInput.parse(payload)
  const data = await api.update(id, parsed)
  return AppointmentSchema.parse({ ...data })
}

export async function removeAppointment(id: number) {
  return await api.remove(id)
}

export async function syncDelta(params: { business_id: number; updated_since?: string; exclude_ids?: number[] }) {
  return await api.syncDelta(params)
}

