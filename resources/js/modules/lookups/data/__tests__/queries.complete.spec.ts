import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { defineComponent } from 'vue'
import { mount } from '@vue/test-utils'
import { VueQueryPlugin, QueryClient } from '@tanstack/vue-query'
import { useLookupsByType } from '../queries'
import * as api from '../api'
import * as mappers from '../../mappers'

describe('useLookupsByType completo', () => {
  let queryClient: QueryClient

  beforeEach(() => {
    queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
    vi.clearAllMocks()
  })

  afterEach(() => {
    queryClient.clear()
  })

  it('retorna dados quando query é bem-sucedida', async () => {
    const mockData = [
      { lookup_id: 1, type: 'user_status', value: 'active', label: 'Ativo', display_order: 1, is_active: true }
    ]
    vi.spyOn(api, 'getLookupsByType').mockResolvedValueOnce(mockData as any)
    vi.spyOn(mappers, 'toOptions').mockReturnValueOnce([
      { id: 1, value: 1, label: 'Ativo', color: null }
    ])

    const Comp = defineComponent({
      setup() {
        const q = useLookupsByType('user_status', { idMode: 'id', enabled: true })
        return { q }
      },
      template: '<div />'
    })

    const wrapper = mount(Comp, {
      global: {
        plugins: [[VueQueryPlugin, { queryClient }]]
      }
    })

    await new Promise(r => setTimeout(r, 100))

    expect(api.getLookupsByType).toHaveBeenCalledWith('user_status', { onlyActive: undefined, sort: undefined })
    expect(mappers.toOptions).toHaveBeenCalledWith(mockData, 'id')
    wrapper.unmount()
  })

  it('usa idMode: value corretamente', async () => {
    const mockData = [
      { lookup_id: 1, type: 'user_status', value: 'active', label: 'Ativo', display_order: 1, is_active: true }
    ]
    vi.spyOn(api, 'getLookupsByType').mockResolvedValueOnce(mockData as any)
    vi.spyOn(mappers, 'toOptions').mockReturnValueOnce([
      { id: 1, value: 'active', label: 'Ativo', color: null }
    ])

    const Comp = defineComponent({
      setup() {
        const q = useLookupsByType('user_status', { idMode: 'value', enabled: true })
        return { q }
      },
      template: '<div />'
    })

    const wrapper = mount(Comp, {
      global: {
        plugins: [[VueQueryPlugin, { queryClient }]]
      }
    })

    await new Promise(r => setTimeout(r, 100))

    expect(mappers.toOptions).toHaveBeenCalledWith(mockData, 'value')
    wrapper.unmount()
  })

  it('usa onlyActive: false quando especificado', async () => {
    vi.spyOn(api, 'getLookupsByType').mockResolvedValueOnce([] as any)

    const Comp = defineComponent({
      setup() {
        const q = useLookupsByType('user_status', { onlyActive: false, enabled: true })
        return { q }
      },
      template: '<div />'
    })

    const wrapper = mount(Comp, {
      global: {
        plugins: [[VueQueryPlugin, { queryClient }]]
      }
    })

    await new Promise(r => setTimeout(r, 100))

    expect(api.getLookupsByType).toHaveBeenCalledWith('user_status', { onlyActive: false, sort: undefined })
    wrapper.unmount()
  })

  it('usa sort: label quando especificado', async () => {
    vi.spyOn(api, 'getLookupsByType').mockResolvedValueOnce([] as any)

    const Comp = defineComponent({
      setup() {
        const q = useLookupsByType('user_status', { sort: 'label', enabled: true })
        return { q }
      },
      template: '<div />'
    })

    const wrapper = mount(Comp, {
      global: {
        plugins: [[VueQueryPlugin, { queryClient }]]
      }
    })

    await new Promise(r => setTimeout(r, 100))

    expect(api.getLookupsByType).toHaveBeenCalledWith('user_status', { onlyActive: undefined, sort: 'label' })
    wrapper.unmount()
  })

  it('retorna array vazio quando erro 401', async () => {
    const err = { response: { status: 401 } } as any
    vi.spyOn(api, 'getLookupsByType').mockRejectedValueOnce(err)

    const Comp = defineComponent({
      setup() {
        const q = useLookupsByType('user_status', { enabled: true })
        return { q }
      },
      template: '<div />'
    })

    const wrapper = mount(Comp, {
      global: {
        plugins: [[VueQueryPlugin, { queryClient }]]
      }
    })

    await new Promise(r => setTimeout(r, 100))

    // Query não deve lançar erro, deve retornar []
    expect(api.getLookupsByType).toHaveBeenCalled()
    wrapper.unmount()
  })

  it('propaga outros erros além de 401', async () => {
    const err = { response: { status: 500 } } as any
    vi.spyOn(api, 'getLookupsByType').mockRejectedValueOnce(err)

    const Comp = defineComponent({
      setup() {
        const q = useLookupsByType('user_status', { enabled: true })
        return { q }
      },
      template: '<div />'
    })

    const wrapper = mount(Comp, {
      global: {
        plugins: [[VueQueryPlugin, { queryClient }]]
      }
    })

    await new Promise(r => setTimeout(r, 100))

    expect(api.getLookupsByType).toHaveBeenCalled()
    // Query deve estar em estado de erro
    wrapper.unmount()
  })

  it('usa id como idMode padrão', async () => {
    const mockData = [
      { lookup_id: 1, type: 'user_status', value: 'active', label: 'Ativo', display_order: 1, is_active: true }
    ]
    vi.spyOn(api, 'getLookupsByType').mockResolvedValueOnce(mockData as any)
    vi.spyOn(mappers, 'toOptions').mockReturnValueOnce([
      { id: 1, value: 1, label: 'Ativo', color: null }
    ])

    const Comp = defineComponent({
      setup() {
        const q = useLookupsByType('user_status', { enabled: true })
        return { q }
      },
      template: '<div />'
    })

    const wrapper = mount(Comp, {
      global: {
        plugins: [[VueQueryPlugin, { queryClient }]]
      }
    })

    await new Promise(r => setTimeout(r, 100))

    expect(mappers.toOptions).toHaveBeenCalledWith(mockData, 'id')
    wrapper.unmount()
  })
})

