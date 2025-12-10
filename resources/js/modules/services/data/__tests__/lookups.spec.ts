import { describe, it, expect, beforeEach, vi } from 'vitest'
import * as api from '../../../lookups/data/api'
import { getServiceStatusOptions } from '../lookups'

describe('services lookups', () => {
  beforeEach(() => { vi.resetAllMocks() })
  it('getServiceStatusOptions usa type service_status e mapeia opções', async () => {
    vi.spyOn(api, 'getLookupsByType').mockResolvedValue([
      { lookup_id: 10, type: 'service_status', value: 'active', label: 'Ativo', display_order: 1, is_active: true },
      { lookup_id: 11, type: 'service_status', value: 'inactive', label: 'Inativo', display_order: 2, is_active: true }
    ] as any)
    const opts = await getServiceStatusOptions('value')
    expect(opts[0].value).toBe('active')
    expect(opts[0].label).toBe('Ativo')
  })
})
