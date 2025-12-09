import { computed } from 'vue'

export function useFilteredPagedList(byIdRef, {
  businessIdRef,
  searchRef,
  pageRef,
  perPageRef,
  matchFn = () => true,
  scopeFn = (items, businessId) => {
    if (!businessId) return items
    return items.filter(u => u?.business_id == null || u?.business_id === businessId)
  }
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
