import { describe, it, expect, vi, beforeEach } from 'vitest'
import { defineComponent } from 'vue'
import { mount } from '@vue/test-utils'
import { VueQueryPlugin, QueryClient } from '@tanstack/vue-query'
import { LookupFilterProvider } from '../LookupFilterProvider'
import { useLookupsByType } from '@modules/lookups/data/queries'

// Mock useLookupsByType
vi.mock('@modules/lookups/data/queries', () => ({
  useLookupsByType: vi.fn()
}))

describe('LookupFilterProvider', () => {
  let queryClient: QueryClient
  let mockQuery: any

  beforeEach(() => {
    queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
    vi.clearAllMocks()

    mockQuery = {
      data: { value: [] },
      isLoading: { value: false },
      isError: { value: false }
    }
    ;(useLookupsByType as any).mockReturnValue(mockQuery)
  })

  describe('construção', () => {
    it('cria provider com tipo e idMode padrão', () => {
      const provider = new LookupFilterProvider('user_status')
      
      expect(useLookupsByType).toHaveBeenCalledWith('user_status', {
        onlyActive: true,
        sort: 'display_order',
        idMode: 'value'
      })
    })

    it('cria provider com idMode customizado', () => {
      const provider = new LookupFilterProvider('user_status', { idMode: 'id' })
      
      expect(useLookupsByType).toHaveBeenCalledWith('user_status', {
        onlyActive: true,
        sort: 'display_order',
        idMode: 'id'
      })
    })
  })

  describe('getOptions', () => {
    it('retorna opções quando dados estão disponíveis', async () => {
      mockQuery.data.value = [
        { value: 'active', label: 'Ativo', color: '#10B981' },
        { value: 'inactive', label: 'Inativo', color: null }
      ]
      
      const provider = new LookupFilterProvider('user_status')
      const options = await provider.getOptions()
      
      expect(options.length).toBe(2)
      expect(options[0].value).toBe('active')
      expect(options[0].label).toBe('Ativo')
    })

    it('retorna array vazio quando dados não estão disponíveis', async () => {
      mockQuery.data.value = null
      
      const provider = new LookupFilterProvider('user_status')
      const options = await provider.getOptions()
      
      expect(options).toEqual([])
    })

    it('retorna array vazio quando dados não são array', async () => {
      mockQuery.data.value = {}
      
      const provider = new LookupFilterProvider('user_status')
      const options = await provider.getOptions()
      
      expect(options).toEqual([])
    })
  })

  describe('getOptionsReactive', () => {
    it('retorna computed com opções reativas', () => {
      mockQuery.data.value = [
        { value: 'active', label: 'Ativo' },
        { value: 'inactive', label: 'Inativo' }
      ]
      
      const provider = new LookupFilterProvider('user_status')
      const reactive = provider.getOptionsReactive()
      
      expect(reactive.value.length).toBe(2)
      expect(reactive.value[0].value).toBe('active')
    })

    it('remove duplicatas baseado em value', () => {
      mockQuery.data.value = [
        { value: 'active', label: 'Ativo' },
        { value: 'active', label: 'Ativo Duplicado' },
        { value: 'inactive', label: 'Inativo' }
      ]
      
      const provider = new LookupFilterProvider('user_status')
      const reactive = provider.getOptionsReactive()
      
      expect(reactive.value.length).toBe(2)
      expect(reactive.value[0].value).toBe('active')
      expect(reactive.value[1].value).toBe('inactive')
    })

    it('retorna array vazio quando dados não são array', () => {
      mockQuery.data.value = null
      
      const provider = new LookupFilterProvider('user_status')
      const reactive = provider.getOptionsReactive()
      
      expect(reactive.value).toEqual([])
    })
  })

  describe('getLabel', () => {
    it('retorna label quando value existe', () => {
      mockQuery.data.value = [
        { value: 'active', label: 'Ativo' },
        { value: 'inactive', label: 'Inativo' }
      ]
      
      const provider = new LookupFilterProvider('user_status')
      const label = provider.getLabel('active')
      
      expect(label).toBe('Ativo')
    })

    it('retorna string do value quando não encontrado', () => {
      mockQuery.data.value = [
        { value: 'active', label: 'Ativo' }
      ]
      
      const provider = new LookupFilterProvider('user_status')
      const label = provider.getLabel('nonexistent')
      
      expect(label).toBe('nonexistent')
    })

    it('retorna string quando value é número', () => {
      mockQuery.data.value = [
        { value: 1, label: 'Um' },
        { value: 2, label: 'Dois' }
      ]
      
      const provider = new LookupFilterProvider('test', { idMode: 'id' })
      const label = provider.getLabel(1)
      
      expect(label).toBe('Um')
    })
  })

  describe('isLoading', () => {
    it('retorna true quando está carregando', () => {
      mockQuery.isLoading.value = true
      
      const provider = new LookupFilterProvider('user_status')
      const isLoading = provider.isLoading()
      
      expect(isLoading).toBe(true)
    })

    it('retorna false quando não está carregando', () => {
      mockQuery.isLoading.value = false
      
      const provider = new LookupFilterProvider('user_status')
      const isLoading = provider.isLoading()
      
      expect(isLoading).toBe(false)
    })

    it('retorna false quando isLoading é undefined', () => {
      mockQuery.isLoading = undefined
      
      const provider = new LookupFilterProvider('user_status')
      const isLoading = provider.isLoading()
      
      expect(isLoading).toBe(false)
    })
  })

  describe('hasError', () => {
    it('retorna true quando há erro', () => {
      mockQuery.isError.value = true
      
      const provider = new LookupFilterProvider('user_status')
      const hasError = provider.hasError()
      
      expect(hasError).toBe(true)
    })

    it('retorna false quando não há erro', () => {
      mockQuery.isError.value = false
      
      const provider = new LookupFilterProvider('user_status')
      const hasError = provider.hasError()
      
      expect(hasError).toBe(false)
    })

    it('retorna false quando isError é undefined', () => {
      mockQuery.isError = undefined
      
      const provider = new LookupFilterProvider('user_status')
      const hasError = provider.hasError()
      
      expect(hasError).toBe(false)
    })
  })
})

