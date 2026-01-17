export const taxonomyKeys = {
    all: ['taxonomies'] as const,
    lists: () => [...taxonomyKeys.all, 'list'] as const,
    list: (filters: Record<string, any>) => [...taxonomyKeys.lists(), filters] as const,
    byType: (type: string) => [...taxonomyKeys.all, 'type', type] as const,
    details: () => [...taxonomyKeys.all, 'detail'] as const,
    detail: (id: number) => [...taxonomyKeys.details(), id] as const,
}
