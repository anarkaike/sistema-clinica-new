import { createEntityApi } from '@common/api/entityApiFactory'
import { AppointmentIntegration } from '../domain/model'
import { AppointmentIntegrationSchema, CreateAppointmentIntegrationInput, UpdateAppointmentIntegrationInput } from '../domain/validation'

const api = createEntityApi({
    basePath: '/v1/appointment-integrations',
    syncPath: '/v1/appointment-integrations/sync',
    normalizeListItem: (e: any, business_id: number) => AppointmentIntegrationSchema.parse({ ...e, id: e.appointment_integration_id || e.id }) as AppointmentIntegration,
    normalizeById: (e: any, business_id: number) => AppointmentIntegrationSchema.parse({ ...e, id: e.appointment_integration_id || e.id }) as AppointmentIntegration
})

export async function listAppointmentIntegrations(params: { business_id: number; appointment_id?: number; calendar_integration_id?: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
    const { items, meta } = await api.list(params)
    return { integrations: items as AppointmentIntegration[], meta }
}

export async function listAppointmentIntegrationsNoCache(params: { business_id: number; appointment_id?: number; calendar_integration_id?: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
    const { items, meta } = await api.listNoCache(params)
    return { integrations: items as AppointmentIntegration[], meta }
}

export async function getAppointmentIntegrationById(business_id: number, id: number) {
    const integration = await api.getById(business_id, id)
    return integration as AppointmentIntegration
}

export async function createAppointmentIntegration(payload: any) {
    const parsed = CreateAppointmentIntegrationInput.parse(payload)
    const data = await api.create(parsed)
    return AppointmentIntegrationSchema.parse({ ...data, id: data.appointment_integration_id || data.id }) as AppointmentIntegration
}

export async function updateAppointmentIntegration(id: number, payload: any) {
    const parsed = UpdateAppointmentIntegrationInput.parse(payload)
    const data = await api.update(id, parsed)
    return AppointmentIntegrationSchema.parse({ ...data, id: data.appointment_integration_id || data.id }) as AppointmentIntegration
}

export async function removeAppointmentIntegration(id: number) {
    await api.remove(id)
    return { id }
}
