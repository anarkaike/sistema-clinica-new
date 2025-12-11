export function keyToString(key: readonly unknown[]) {
  return JSON.stringify(key)
}

export function createEntityKeys(entity: string) {
  function indexes(businessId: number, q: Record<string, any>) {
    return ['business', businessId, entity, 'indexes', q] as const
  }
  function record(businessId: number, id: number) {
    return ['business', businessId, entity, 'records', id] as const
  }
  function records(businessId: number) {
    return ['business', businessId, entity, 'records'] as const
  }
  function order(businessId: number, q: Record<string, any>) {
    return ['business', businessId, entity, 'order', q] as const
  }
  function summary(businessId: number, q: Record<string, any>) {
    return ['business', businessId, entity, 'summary', { search: q?.search || '', filters: q?.filters || {} }] as const
  }
  return {
    indexes,
    record,
    records,
    order,
    summary,
    // compatibilidade com chaves antigas
    list: indexes,
    byId: record
  }
}
