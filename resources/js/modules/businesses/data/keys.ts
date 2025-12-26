export const businessesKeys = {
  all: ['businesses'] as const,
  lists: () => [...businessesKeys.all, 'list'] as const,
  list: (filters: Record<string, unknown>) => [...businessesKeys.lists(), { filters }] as const,
  details: () => [...businessesKeys.all, 'detail'] as const,
  detail: (id: number) => [...businessesKeys.details(), id] as const,
}
