import { describe, it, expect, vi } from 'vitest'
import { toOptions } from '../mappers'
import type { Lookup } from '../domain/model'

// Mock i18n
vi.mock('@/i18n', () => ({
  i18n: {
    global: {
      t: (key: string) => {
        // Simula tradução existente para alguns casos
        if (key === 'lookups.user_status.active') return 'Ativo (Traduzido)'
        if (key === 'lookups.user_status.inactive') return 'Inativo (Traduzido)'
        // Retorna a chave se não houver tradução
        return key
      }
    }
  }
}))

describe('lookups mappers', () => {
  describe('toOptions', () => {
    const mockLookups: Lookup[] = [
      {
        lookup_id: 1,
        type: 'user_status',
        value: 'active',
        label: 'Ativo',
        display_order: 1,
        is_active: true,
        color_hex: '#10B981'
      },
      {
        lookup_id: 2,
        type: 'user_status',
        value: 'inactive',
        label: 'Inativo',
        display_order: 2,
        is_active: true
      },
      {
        lookup_id: 3,
        type: 'service_status',
        value: 'pending',
        label: 'Pendente',
        display_order: 3,
        is_active: true,
        color_hex: null
      }
    ]

    it('retorna opções com idMode: id usando lookup_id como value', () => {
      const options = toOptions(mockLookups, 'id')
      
      expect(options.length).toBe(3)
      expect(options[0].value).toBe(1) // lookup_id
      expect(options[0].id).toBe(1)
      expect(options[1].value).toBe(2) // lookup_id
      expect(options[1].id).toBe(2)
    })

    it('retorna opções com idMode: value usando value como value', () => {
      const options = toOptions(mockLookups, 'value')
      
      expect(options.length).toBe(3)
      expect(options[0].value).toBe('active') // value
      expect(options[0].id).toBe(1)
      expect(options[1].value).toBe('inactive') // value
      expect(options[1].id).toBe(2)
    })

    it('usa tradução i18n quando disponível', () => {
      const options = toOptions(mockLookups.slice(0, 2), 'id')
      
      expect(options[0].label).toBe('Ativo (Traduzido)')
      expect(options[1].label).toBe('Inativo (Traduzido)')
    })

    it('usa label original quando tradução não existe', () => {
      const options = toOptions([mockLookups[2]], 'id')
      
      // Não há tradução para service_status.pending, então usa label original
      expect(options[0].label).toBe('Pendente')
    })

    it('inclui color_hex quando presente', () => {
      const options = toOptions([mockLookups[0]], 'id')
      
      expect(options[0].color).toBe('#10B981')
    })

    it('define color como null quando color_hex é null', () => {
      const options = toOptions([mockLookups[2]], 'id')
      
      expect(options[0].color).toBeNull()
    })

    it('define color como null quando color_hex é undefined', () => {
      const lookupWithoutColor: Lookup = {
        lookup_id: 4,
        type: 'test',
        value: 'test',
        label: 'Test',
        display_order: 1,
        is_active: true
      }
      const options = toOptions([lookupWithoutColor], 'id')
      
      expect(options[0].color).toBeNull()
    })

    it('retorna array vazio quando recebe array vazio', () => {
      const options = toOptions([], 'id')
      
      expect(options).toEqual([])
    })

    it('retorna array vazio quando recebe null', () => {
      const options = toOptions(null as any, 'id')
      
      expect(options).toEqual([])
    })

    it('usa id como padrão quando idMode não é especificado', () => {
      const options = toOptions(mockLookups.slice(0, 1))
      
      expect(options[0].value).toBe(1) // lookup_id (padrão)
    })

    it('preserva todos os campos necessários', () => {
      const options = toOptions([mockLookups[0]], 'id')
      
      expect(options[0]).toHaveProperty('id')
      expect(options[0]).toHaveProperty('value')
      expect(options[0]).toHaveProperty('label')
      expect(options[0]).toHaveProperty('color')
    })

    it('funciona com diferentes tipos de lookup', () => {
      const mixedLookups: Lookup[] = [
        { lookup_id: 1, type: 'user_status', value: 'active', label: 'Ativo', display_order: 1, is_active: true },
        { lookup_id: 2, type: 'service_status', value: 'inactive', label: 'Inativo', display_order: 2, is_active: true },
        { lookup_id: 3, type: 'appointment_status', value: 'pending', label: 'Pendente', display_order: 3, is_active: true, color_hex: '#FF0000' }
      ]
      
      const options = toOptions(mixedLookups, 'value')
      
      expect(options.length).toBe(3)
      expect(options[0].value).toBe('active')
      expect(options[1].value).toBe('inactive')
      expect(options[2].value).toBe('pending')
      expect(options[2].color).toBe('#FF0000')
    })
  })
})

