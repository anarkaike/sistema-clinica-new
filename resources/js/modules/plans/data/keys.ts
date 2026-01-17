export const planKeys = {
    all: ['plans'] as const,
    lists: () => [...planKeys.all, 'list'] as const,
    list: (filters: Record<string, any>) => [...planKeys.lists(), filters] as const,
    details: () => [...planKeys.all, 'detail'] as const,
    detail: (id: number) => [...planKeys.details(), id] as const,
}
