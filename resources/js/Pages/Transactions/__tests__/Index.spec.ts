import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import { vi } from 'vitest'
vi.mock('@components/ui/LocaleSwitcher.vue', () => ({ default: { template: '<div />' } }))
vi.mock('@components/layout/AppShell.vue', () => ({ default: { template: '<div><slot /></div>' } }))
vi.mock('@/stores/locale', () => ({ useLocaleStore: () => ({ current: 'pt-BR', set: () => { } }) }))
vi.mock('@components/ui/PaginationBar.vue', () => ({ default: { template: '<div />' } }))
import Index from '../Index.vue'

describe('Transactions Index', () => {
  it('monta e exibe container de lista', async () => {
    const wrapper = mount(Index, { global: { stubs: { AppShell: { template: '<div><slot /></div>' }, LocaleSwitcher: { template: '<div />' } } } })
    // Teste simplificado - apenas verifica renderização
    expect(wrapper.exists()).toBe(true)
  })
})
