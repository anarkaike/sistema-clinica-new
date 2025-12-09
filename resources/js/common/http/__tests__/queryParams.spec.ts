import { describe, it, expect } from 'vitest'
import { buildListParams } from '../../http/queryParams'

describe('buildListParams', () => {
  it('maps per_page to limit and preserves search/page/filters', () => {
    const params = buildListParams({ search: 'foo', page: 2, per_page: 5, filters: { status: 'active' } })
    expect(params).toEqual({ search: 'foo', page: 2, limit: 5, status: 'active' })
  })

  it('omits undefined values and handles empty filters', () => {
    const params = buildListParams({ search: undefined, page: undefined, per_page: undefined, filters: {} })
    expect(params).toEqual({})
  })
})
