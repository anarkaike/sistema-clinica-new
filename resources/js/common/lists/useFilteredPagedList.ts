import { computed } from 'vue'

export function useFilteredPagedList<T>(
  byIdRef: any,
  {
  businessIdRef,
  searchRef,
  pageRef,
  perPageRef,
  matchFn = ((_: T) => true) as (item: T, term: string) => boolean,
  scopeFn = ((items: T[], businessId: number) => {
    if (!businessId) return items
    return items.filter(u => (u as any)?.business_id == null || (u as any)?.business_id === businessId)
  }) as (items: T[], businessId: number) => T[]
}) {
  const items = computed(() => {
    const businessId = businessIdRef?.value || 0
    const term = String(searchRef?.value || '')
    const per = Number(perPageRef?.value || 10)
    const pg = Number(pageRef?.value || 1)
    const all = Array.from((byIdRef?.value || new Map()).values())
    const scoped = scopeFn(all, businessId)
    const filtered = term ? scoped.filter(u => matchFn(u, term)) : scoped
    const start = Math.max(0, (pg - 1) * per)
    const end = start + per
    return filtered.slice(start, end)
  })

  const meta = computed(() => {
    const businessId = businessIdRef?.value || 0
    const term = String(searchRef?.value || '')
    const per = Number(perPageRef?.value || 10)
    const all = Array.from((byIdRef?.value || new Map()).values())
    const scoped = scopeFn(all, businessId)
    const filtered = term ? scoped.filter(u => matchFn(u, term)) : scoped
    return { total: filtered.length, per_page: per }
  })

  return { items, meta }
}
