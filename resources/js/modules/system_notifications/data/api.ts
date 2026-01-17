import { getJSON, getJSONNoCache, putJSON } from '@services/http'
import type { SystemNotification } from '../domain/model'
import { SystemNotificationSchema } from '../domain/validation'

const BASE_PATH = '/v1/system-notifications'

export async function listSystemNotifications(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
    const { business_id, search, page, per_page, filters } = params || {}
    const flat: Record<string, any> = { business_id, ...(filters || {}) }
    if (search) flat.search = search
    if (page) flat.page = page
    if (per_page) flat.limit = per_page
    const data = await getJSON(BASE_PATH, { params: flat })
    const rows = (data?.data || []).map((e: any) => SystemNotificationSchema.parse({ ...e, id: e.notification_id || e.id })) as SystemNotification[]
    return { notifications: rows, meta: data?.meta || {} }
}

export async function listSystemNotificationsNoCache(params: { business_id: number; search?: string; page?: number; per_page?: number; filters?: Record<string, any> }) {
    const { business_id, search, page, per_page, filters } = params || {}
    const flat: Record<string, any> = { business_id, ...(filters || {}) }
    if (search) flat.search = search
    if (page) flat.page = page
    if (per_page) flat.limit = per_page
    const data = await getJSONNoCache(BASE_PATH, { params: flat })
    const rows = (data?.data || []).map((e: any) => SystemNotificationSchema.parse({ ...e, id: e.notification_id || e.id })) as SystemNotification[]
    return { notifications: rows, meta: data?.meta || {} }
}

export async function getSystemNotificationById(business_id: number, id: number) {
    const data = await getJSON(`${BASE_PATH}/${id}`, { params: { business_id } })
    const notification = data?.data || data
    return SystemNotificationSchema.parse({ ...notification, id: notification.notification_id || notification.id }) as SystemNotification
}

export async function markAsRead(id: number) {
    const data = await putJSON(`${BASE_PATH}/${id}/read`, {})
    const notification = data?.data || data
    return SystemNotificationSchema.parse({ ...notification, id: notification.notification_id || notification.id }) as SystemNotification
}

export async function markAllAsRead(business_id: number) {
    await putJSON(`${BASE_PATH}/read-all`, { business_id })
    return { success: true }
}
