export const notificationSettingKeys = {
    all: ['notification_settings'] as const,
    lists: () => [...notificationSettingKeys.all, 'list'] as const,
    list: (businessId: number, filters: Record<string, any>) => [...notificationSettingKeys.lists(), businessId, filters] as const,
    details: () => [...notificationSettingKeys.all, 'detail'] as const,
    detail: (businessId: number, id: number) => [...notificationSettingKeys.details(), businessId, id] as const,
}
