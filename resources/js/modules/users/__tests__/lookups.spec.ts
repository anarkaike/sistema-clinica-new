import { describe, it, expect, beforeEach, vi } from 'vitest'
import * as api from '@modules/lookups/data/api'
import { getUserStatusOptions } from '../data/lookups'

describe('users lookups', () => {
  beforeEach(() => { vi.resetAllMocks() })
  it('getUserStatusOptions usa type user_status e mapeia opções', async () => {
    vi.spyOn(api, 'getLookupsByType').mockResolvedValue([
      { lookup_id: 1, type: 'user_status', value: 'active', label: 'Ativo', display_order: 1, is_active: true, color_hex: '#10B981' },
      { lookup_id: 2, type: 'user_status', value: 'inactive', label: 'Inativo', display_order: 2, is_active: true }
    ] as any)
    const opts = await getUserStatusOptions('id')
    expect(opts[0].value).toBe(1)
    expect(opts[0].label).toBe('Ativo')
  })
})
