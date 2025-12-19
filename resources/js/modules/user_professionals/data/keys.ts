export const USER_PROFESSIONALS_KEY = 'user-professionals'

export const userProfessionalsKeys = {
  all: [USER_PROFESSIONALS_KEY] as const,
  lists: () => [...userProfessionalsKeys.all, 'list'] as const,
  list: (filters: Record<string, any>) => [...userProfessionalsKeys.lists(), filters] as const,
  details: () => [...userProfessionalsKeys.all, 'detail'] as const,
  detail: (id: number) => [...userProfessionalsKeys.details(), id] as const,
}
