export const lookupsKeys = {
  byType: (type: string, q: Record<string, any>) => ['lookups', 'type', type, q] as const,
  byEntityField: (entity: string, field: string, q: Record<string, any>) => ['lookups', 'entity', entity, 'field', field, q] as const,
}

export function keyToString(key: readonly unknown[]) {
  return JSON.stringify(key)
}
