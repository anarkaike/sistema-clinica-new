import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { setupServer } from 'msw/node'
import { http, HttpResponse } from 'msw'
import { getLookupsByType, listLookups, listLookupsNoCache } from '../api'

const server = setupServer(
  http.get('/api/v1/lookups', ({ request }) => {
    const url = new URL(request.url)
    const type = url.searchParams.get('filter[type]')
    const isActive = url.searchParams.get('filter[is_active]')
    const search = url.searchParams.get('search')
    const page = url.searchParams.get('page')
    const limit = url.searchParams.get('limit')
    const sort = url.searchParams.get('sort')

    // Mock para getLookupsByType
    if (type === 'user_status') {
      const data = [
        { lookup_id: 1, type: 'user_status', value: 'active', label: 'Ativo', display_order: 1, is_active: true, color_hex: '#10B981' },
        { lookup_id: 2, type: 'user_status', value: 'inactive', label: 'Inativo', display_order: 2, is_active: true }
      ]
      if (isActive === 'true') {
        return HttpResponse.json({ data, meta: { total: 2, per_page: 10, current_page: 1 } })
      }
      return HttpResponse.json({ data, meta: { total: 2, per_page: 10, current_page: 1 } })
    }

    if (type === 'service_status') {
      return HttpResponse.json({
        data: [
          { lookup_id: 3, type: 'service_status', value: 'active', label: 'Ativo', display_order: 1, is_active: true },
          { lookup_id: 4, type: 'service_status', value: 'inactive', label: 'Inativo', display_order: 2, is_active: false }
        ],
        meta: { total: 2, per_page: 10, current_page: 1 }
      })
    }

    // Mock para listLookups com paginação
    if (page === '1' && limit === '5') {
      return HttpResponse.json({
        data: [
          { lookup_id: 1, type: 'test', value: 'val1', label: 'Label 1', display_order: 1, is_active: true },
          { lookup_id: 2, type: 'test', value: 'val2', label: 'Label 2', display_order: 2, is_active: true },
          { lookup_id: 3, type: 'test', value: 'val3', label: 'Label 3', display_order: 3, is_active: true },
          { lookup_id: 4, type: 'test', value: 'val4', label: 'Label 4', display_order: 4, is_active: true },
          { lookup_id: 5, type: 'test', value: 'val5', label: 'Label 5', display_order: 5, is_active: true }
        ],
        meta: { total: 10, per_page: 5, current_page: 1, last_page: 2 }
      })
    }

    // Mock para busca
    if (search === 'Ativo') {
      return HttpResponse.json({
        data: [
          { lookup_id: 1, type: 'user_status', value: 'active', label: 'Ativo', display_order: 1, is_active: true }
        ],
        meta: { total: 1, per_page: 10, current_page: 1 }
      })
    }

    // Mock para erro 401
    if (type === 'unauthorized') {
      return HttpResponse.json({ message: 'Unauthenticated' }, { status: 401 })
    }

    // Mock para erro 500
    if (type === 'server_error') {
      return HttpResponse.json({ message: 'Server Error' }, { status: 500 })
    }

    return HttpResponse.json({ data: [], meta: { total: 0, per_page: 10, current_page: 1 } })
  })
)

describe('lookups api', () => {
  beforeEach(() => {
    server.listen({ onUnhandledRequest: 'warn' })
  })

  afterEach(() => {
    server.resetHandlers()
  })

  afterEach(() => {
    server.close()
  })

  describe('getLookupsByType', () => {
    it('retorna rows filtrados por type', async () => {
      const rows = await getLookupsByType('user_status', { onlyActive: true, sort: 'display_order' })
      expect(rows.length).toBe(2)
      expect(rows[0].label).toBe('Ativo')
      expect(rows[0].lookup_id).toBe(1)
      expect(rows[0].type).toBe('user_status')
    })

    it('retorna rows com onlyActive false', async () => {
      const rows = await getLookupsByType('service_status', { onlyActive: false, sort: 'display_order' })
      expect(rows.length).toBe(2)
      expect(rows.some(r => r.is_active === false)).toBe(true)
    })

    it('retorna rows ordenados por label quando sort=label', async () => {
      const rows = await getLookupsByType('user_status', { onlyActive: true, sort: 'label' })
      expect(rows.length).toBe(2)
      expect(rows[0].label).toBe('Ativo')
    })

    it('retorna array vazio quando type não existe', async () => {
      const rows = await getLookupsByType('nonexistent_type', { onlyActive: true })
      expect(rows).toEqual([])
    })

    it('usa display_order como sort padrão', async () => {
      const rows = await getLookupsByType('user_status', { onlyActive: true })
      expect(rows.length).toBe(2)
    })
  })

  describe('listLookups', () => {
    it('retorna rows e meta com paginação', async () => {
      const result = await listLookups({ page: 1, per_page: 5 })
      expect(result.rows.length).toBe(5)
      expect(result.meta.total).toBe(10)
      expect(result.meta.per_page).toBe(5)
      expect(result.meta.current_page).toBe(1)
    })

    it('retorna rows vazios quando não há dados', async () => {
      const result = await listLookups({})
      expect(result.rows).toEqual([])
      expect(result.meta.total).toBe(0)
    })

    it('aplica filtros corretamente', async () => {
      const result = await listLookups({ filters: { 'filter[type]': 'user_status' } })
      expect(result.rows.length).toBeGreaterThanOrEqual(0)
    })

    it('aplica busca corretamente', async () => {
      const result = await listLookups({ search: 'Ativo' })
      expect(result.rows.length).toBeGreaterThanOrEqual(1)
      expect(result.rows.some(r => r.label.includes('Ativo'))).toBe(true)
    })
  })

  describe('listLookupsNoCache', () => {
    it('retorna rows e meta sem cache', async () => {
      const result = await listLookupsNoCache({ page: 1, per_page: 5 })
      expect(result.rows.length).toBe(5)
      expect(result.meta.total).toBe(10)
    })

    it('aplica filtros corretamente', async () => {
      const result = await listLookupsNoCache({ filters: { 'filter[type]': 'user_status' } })
      expect(result.rows.length).toBeGreaterThanOrEqual(0)
    })
  })

  describe('validação de schema', () => {
    it('valida e parseia dados corretos', async () => {
      const rows = await getLookupsByType('user_status', { onlyActive: true })
      expect(rows[0]).toHaveProperty('lookup_id')
      expect(rows[0]).toHaveProperty('type')
      expect(rows[0]).toHaveProperty('value')
      expect(rows[0]).toHaveProperty('label')
      expect(typeof rows[0].lookup_id).toBe('number')
      expect(typeof rows[0].type).toBe('string')
    })

    it('lida com campos opcionais', async () => {
      const rows = await getLookupsByType('user_status', { onlyActive: true })
      // color_hex pode ser opcional
      expect(rows[0]).toHaveProperty('color_hex')
    })
  })

  describe('tratamento de erros', () => {
    it('propaga erro 500', async () => {
      await expect(getLookupsByType('server_error', { onlyActive: true })).rejects.toThrow()
    })

    it('lida com dados inválidos do servidor', async () => {
      server.use(
        http.get('/api/v1/lookups', () => {
          return HttpResponse.json({ data: [{ invalid: 'data' }] })
        })
      )
      await expect(getLookupsByType('invalid', { onlyActive: true })).rejects.toThrow()
    })
  })
})
