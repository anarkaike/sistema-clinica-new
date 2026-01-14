import { computed, Ref } from 'vue'

interface FilteredPagedListOptions<T> {
  businessIdRef?: Ref<number | null | undefined>;
  searchRef?: Ref<string>;
  pageRef?: Ref<number>;
  perPageRef?: Ref<number>;
  matchFn?: (item: T, term: string) => boolean;
  scopeFn?: (items: T[], businessId: number) => T[];
}

export function useFilteredPagedList<T>(
  byIdRef: Ref<Map<any, T>>,
  options: FilteredPagedListOptions<T>
) {
  const {
    businessIdRef,
    searchRef,
    pageRef,
    perPageRef,
    matchFn = ((_item: T, _term: string) => true),
    scopeFn = ((items: T[], businessId: number) => {
      if (!businessId) return items
      // A tipagem de T deve garantir que ele tenha business_id se esta função for usada.
      // Caso contrário, a função específica da entidade deve ser fornecida.
      return items.filter((item: T) => {
        const businessIdProperty = (item as any)?.business_id; // Usar 'any' aqui é um fallback, o ideal é que T seja mais específico
        return businessIdProperty == null || businessIdProperty === businessId;
      });
    })
  } = options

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
    const total = filtered.length
    const total_pages = Math.ceil(total / per) || 1
    return { total, per_page: per, total_pages }
  })

  return { items, meta }
}
