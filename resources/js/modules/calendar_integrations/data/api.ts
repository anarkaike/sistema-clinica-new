import { createEntityApi } from '@common/api/entityApiFactory'
import { CalendarIntegration } from '../domain/model'
import { CalendarIntegrationSchema, CreateCalendarIntegrationInput, UpdateCalendarIntegrationInput } from '../domain/validation'

const api = createEntityApi({
    basePath: '/v1/calendar-integrations',
    syncPath: '/v1/calendar-integrations/sync',
    normalizeListItem: (e: any, business_id: number) => CalendarIntegrationSchema.parse({ ...e, id: e.calendar_integration_id || e.id }) as CalendarIntegration,
    normalizeById: (e: any, business_id: number) => CalendarIntegrationSchema.parse({ ...e, id: e.calendar_integration_id || e.id }) as CalendarIntegration
})

export async function listCalendarIntegrations(params: { business_id: number; user_id?: number; provider?: string; is_active?: boolean; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
    const { items, meta } = await api.list(params)
    return { integrations: items as CalendarIntegration[], meta }
}

export async function listCalendarIntegrationsNoCache(params: { business_id: number; user_id?: number; provider?: string; is_active?: boolean; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
    const { items, meta } = await api.listNoCache(params)
    return { integrations: items as CalendarIntegration[], meta }
}

export async function getCalendarIntegrationById(business_id: number, id: number) {
    const integration = await api.getById(business_id, id)
    return integration as CalendarIntegration
}

export async function createCalendarIntegration(payload: any) {
    const parsed = CreateCalendarIntegrationInput.parse(payload)
    const data = await api.create(parsed)
    return CalendarIntegrationSchema.parse({ ...data, id: data.calendar_integration_id || data.id }) as CalendarIntegration
}

export async function updateCalendarIntegration(id: number, payload: any) {
    const parsed = UpdateCalendarIntegrationInput.parse(payload)
    const data = await api.update(id, parsed)
    return CalendarIntegrationSchema.parse({ ...data, id: data.calendar_integration_id || data.id }) as CalendarIntegration
}

export async function removeCalendarIntegration(id: number) {
    await api.remove(id)
    return { id }
}
