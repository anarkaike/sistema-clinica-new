export const systemNotificationKeys = {
    all: ['system_notifications'] as const,
    lists: () => [...systemNotificationKeys.all, 'list'] as const,
    list: (businessId: number, filters: Record<string, any>) => [...systemNotificationKeys.lists(), businessId, filters] as const,
    details: () => [...systemNotificationKeys.all, 'detail'] as const,
    detail: (businessId: number, id: number) => [...systemNotificationKeys.details(), businessId, id] as const,
    unread: (businessId: number) => [...systemNotificationKeys.all, 'unread', businessId] as const,
}
