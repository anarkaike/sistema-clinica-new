import { useLookupsByType } from '@modules/lookups/data/queries'
import { getLookupsByType } from '@modules/lookups/data/api'
import { toOptions } from '@modules/lookups/mappers'

export async function getNotificationCategoryOptions(idMode: 'id' | 'value' = 'id') {
  const rows = await getLookupsByType('notification_category', { onlyActive: true, sort: 'display_order' })
  return toOptions(rows, idMode)
}

export function useNotificationCategoryOptions(idMode: 'id' | 'value' = 'id') {
  return useLookupsByType('notification_category', { onlyActive: true, sort: 'display_order', idMode })
}

export async function getNotificationSubcategoryOptions(idMode: 'id' | 'value' = 'id') {
  const rows = await getLookupsByType('notification_subcategory', { onlyActive: true, sort: 'display_order' })
  return toOptions(rows, idMode)
}

export function useNotificationSubcategoryOptions(idMode: 'id' | 'value' = 'id') {
  return useLookupsByType('notification_subcategory', { onlyActive: true, sort: 'display_order', idMode })
}
