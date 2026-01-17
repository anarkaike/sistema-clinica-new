export const scheduleOverrideKeys = {
    all: ['schedule_overrides'] as const,
    lists: () => [...scheduleOverrideKeys.all, 'list'] as const,
    list: (businessId: number, filters: Record<string, any>) => [...scheduleOverrideKeys.lists(), businessId, filters] as const,
    details: () => [...scheduleOverrideKeys.all, 'detail'] as const,
    detail: (businessId: number, id: number) => [...scheduleOverrideKeys.details(), businessId, id] as const,
}
