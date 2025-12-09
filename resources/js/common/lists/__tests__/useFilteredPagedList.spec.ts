import { describe, it, expect } from 'vitest'
import { ref } from 'vue'
import { useFilteredPagedList } from '../useFilteredPagedList'

const matchFn = (u: any, term: string) => String(u?.name || '').toLowerCase().includes(String(term || '').toLowerCase())
const scopeFn = (arr: any[], bid: number) => arr.filter(u => u?.business_id == null || u?.business_id === bid)

describe('useFilteredPagedList', () => {
  it('filters, scopes and paginates records', () => {
    const records = ref(new Map<number, any>([
      [1, { id: 1, name: 'Alpha', business_id: 1 }],
      [2, { id: 2, name: 'Beta', business_id: 1 }],
      [3, { id: 3, name: 'Gamma', business_id: 2 }],
    ]))
    const businessId = ref(1)
    const search = ref('a')
    const page = ref(1)
    const per = ref(1)
    const { items, meta } = useFilteredPagedList(records, { businessIdRef: businessId, searchRef: search, pageRef: page, perPageRef: per, matchFn, scopeFn })
    expect(meta.value.total).toBe(2)
    expect(items.value.length).toBe(1)
  })
})
