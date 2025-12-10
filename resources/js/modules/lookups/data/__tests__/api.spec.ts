import { describe, it, expect, beforeEach } from 'vitest'
import { setupServer } from 'msw/node'
import { http, HttpResponse } from 'msw'
import { getLookupsByType } from '../api'

const server = setupServer(
  http.get('/api/v1/lookups', ({ request }) => {
    const url = new URL(request.url)
    const type = url.searchParams.get('filter[type]')
    if (type === 'user_status') {
      return HttpResponse.json({
        data: [
          { lookup_id: 1, type: 'user_status', value: 'active', label: 'Ativo', display_order: 1, is_active: true, color_hex: '#10B981' },
          { lookup_id: 2, type: 'user_status', value: 'inactive', label: 'Inativo', display_order: 2, is_active: true }
        ],
        meta: { total: 2, per_page: 10, current_page: 1 }
      })
    }
    return HttpResponse.json({ data: [], meta: { total: 0, per_page: 10, current_page: 1 } })
  })
)

describe('lookups api', () => {
  beforeEach(() => { server.listen() })
  it('getLookupsByType retorna rows filtrados por type', async () => {
    const rows = await getLookupsByType('user_status', { onlyActive: true, sort: 'display_order' })
    expect(rows.length).toBe(2)
    expect(rows[0].label).toBe('Ativo')
  })
})
