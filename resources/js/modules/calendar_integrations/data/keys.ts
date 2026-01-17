export const calendarIntegrationKeys = {
    all: ['calendar_integrations'] as const,
    lists: () => [...calendarIntegrationKeys.all, 'list'] as const,
    list: (businessId: number, filters: Record<string, any>) => [...calendarIntegrationKeys.lists(), businessId, filters] as const,
    details: () => [...calendarIntegrationKeys.all, 'detail'] as const,
    detail: (businessId: number, id: number) => [...calendarIntegrationKeys.details(), businessId, id] as const,
}
