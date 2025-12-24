import { describe, it, expect, vi } from 'vitest'
import * as api from '@modules/lookups/data/api'
import { getAppointmentStatusOptions } from '../data/lookups'

describe('appointments lookups', () => {
  it('getAppointmentStatusOptions usa type appointment_status e mapeia opções', async () => {
    vi.spyOn(api, 'getLookupsByType').mockResolvedValue([
      { lookup_id: 100, type: 'appointment_status', value: 'confirmed', label: 'Confirmado', display_order: 2, is_active: true },
      { lookup_id: 101, type: 'appointment_status', value: 'pending', label: 'Pendente', display_order: 1, is_active: true }
    ] as any)
    const opts = await getAppointmentStatusOptions('value')
    expect(opts[0].value).toBe('confirmed')
    expect(opts[0].label).toBe('Confirmado')
  })
})
