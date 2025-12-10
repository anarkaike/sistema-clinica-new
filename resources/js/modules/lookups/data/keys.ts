export const lookupsKeys = {
  byType: (type: string, q: Record<string, any>) => ['lookups', 'type', type, q] as const,
}

export function keyToString(key: readonly unknown[]) {
  return JSON.stringify(key)
}
