import { describe, it, expect, vi } from 'vitest'
import * as httpMod from '../../../services/http'
import { getSessionContext } from '../data/api'

describe('auth session api', () => {
  it('getSessionContext delega para http e normaliza retorno', async () => {
    vi.spyOn(httpMod, 'getJSON').mockResolvedValueOnce({
      success: true,
      data: {
        user: { id: 1, name: 'A', email: 'a@a.com', business_id: 10, business_unit_id: 20 },
        business: { business_id: 10, name: 'Clinica' },
        business_unit: { business_unit_id: 20, business_id: 10, name: 'Unidade' },
        membership: { membership_id: 30, business_id: 10, business_unit_id: 20, role: 'admin' }
      }
    } as any)
    const ctx = await getSessionContext()
    expect((ctx as any)?.user?.id).toBe(1)
    expect((ctx as any)?.business?.business_id).toBe(10)
    expect((ctx as any)?.business_unit?.business_unit_id).toBe(20)
    expect((ctx as any)?.membership?.role).toBe('admin')
  })
})

