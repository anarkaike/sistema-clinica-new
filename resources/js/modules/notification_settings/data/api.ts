import { createEntityApi } from '@common/api/entityApiFactory'
import { NotificationSetting } from '../domain/model'
import { NotificationSettingSchema, CreateNotificationSettingInput, UpdateNotificationSettingInput } from '../domain/validation'

const api = createEntityApi({
    basePath: '/v1/notification-settings',
    syncPath: '/v1/notification-settings/sync',
    normalizeListItem: (e: any, business_id: number) => NotificationSettingSchema.parse({ ...e, id: e.notification_setting_id || e.id }) as NotificationSetting,
    normalizeById: (e: any, business_id: number) => NotificationSettingSchema.parse({ ...e, id: e.notification_setting_id || e.id }) as NotificationSetting
})

export async function listNotificationSettings(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
    const { items, meta } = await api.list(params)
    return { settings: items as NotificationSetting[], meta }
}

export async function listNotificationSettingsNoCache(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
    const { items, meta } = await api.listNoCache(params)
    return { settings: items as NotificationSetting[], meta }
}

export async function getNotificationSettingById(business_id: number, id: number) {
    const setting = await api.getById(business_id, id)
    return setting as NotificationSetting
}

export async function createNotificationSetting(payload: any) {
    const parsed = CreateNotificationSettingInput.parse(payload)
    const data = await api.create(parsed)
    return NotificationSettingSchema.parse({ ...data, id: data.notification_setting_id || data.id }) as NotificationSetting
}

export async function updateNotificationSetting(id: number, payload: any) {
    const parsed = UpdateNotificationSettingInput.parse(payload)
    const data = await api.update(id, parsed)
    return NotificationSettingSchema.parse({ ...data, id: data.notification_setting_id || data.id }) as NotificationSetting
}

export async function removeNotificationSetting(id: number) {
    await api.remove(id)
    return { id }
}

// Alias para compatibilidade com autoModules
export const list = listNotificationSettings
export const create = createNotificationSetting
export const update = updateNotificationSetting
export const remove = removeNotificationSetting
