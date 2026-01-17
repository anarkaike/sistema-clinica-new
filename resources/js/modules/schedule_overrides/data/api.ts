import { createEntityApi } from '@common/api/entityApiFactory'
import { ScheduleOverride } from '../domain/model'
import { ScheduleOverrideSchema, CreateScheduleOverrideInput, UpdateScheduleOverrideInput } from '../domain/validation'

const api = createEntityApi({
    basePath: '/v1/schedule-overrides',
    syncPath: '/v1/schedule-overrides/sync',
    normalizeListItem: (e: any, business_id: number) => ScheduleOverrideSchema.parse({ ...e, id: e.schedule_override_id || e.id }) as ScheduleOverride,
    normalizeById: (e: any, business_id: number) => ScheduleOverrideSchema.parse({ ...e, id: e.schedule_override_id || e.id }) as ScheduleOverride
})

export async function listScheduleOverrides(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
    const { items, meta } = await api.list(params)
    return { scheduleOverrides: items as ScheduleOverride[], meta }
}

export async function listScheduleOverridesNoCache(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
    const { items, meta } = await api.listNoCache(params)
    return { scheduleOverrides: items as ScheduleOverride[], meta }
}

export async function getScheduleOverrideById(business_id: number, id: number) {
    const override = await api.getById(business_id, id)
    return override as ScheduleOverride
}

export async function createScheduleOverride(payload: any) {
    const parsed = CreateScheduleOverrideInput.parse(payload)
    const data = await api.create(parsed)
    return ScheduleOverrideSchema.parse({ ...data, id: data.schedule_override_id || data.id }) as ScheduleOverride
}

export async function updateScheduleOverride(id: number, payload: any) {
    const parsed = UpdateScheduleOverrideInput.parse(payload)
    const data = await api.update(id, parsed)
    return ScheduleOverrideSchema.parse({ ...data, id: data.schedule_override_id || data.id }) as ScheduleOverride
}

export async function removeScheduleOverride(id: number) {
    await api.remove(id)
    return { id }
}

export async function syncDelta(params: { business_id: number; updated_since?: string; exclude_ids?: number[] }) {
    const { changed, deleted, serverTime } = await api.syncDelta(params)
    const normalized = (changed || []).map((e: any) => ScheduleOverrideSchema.parse({ ...e, id: e.schedule_override_id || e.id })) as ScheduleOverride[]
    const tombstones = (deleted || []).map((d: any) => ({ id: Number(d.id), deleted_at: d.deleted_at }))
    return { changed: normalized, deleted: tombstones, serverTime }
}
