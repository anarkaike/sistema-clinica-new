import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'

vi.mock('@/stores/locale', () => ({
  useLocaleStore: () => ({
    current: 'pt-BR',
    availableLocales: [{ code: 'pt-BR' }, { code: 'en-US' }],
    setLocale: vi.fn(),
  }),
}))

import LocaleSwitcher from '../LocaleSwitcher.vue'

describe('LocaleSwitcher modo fechado com ícone apenas', () => {
  it('oculta o label quando iconOnlyClosed está ativo', () => {
    const wrapper = mount(LocaleSwitcher, { props: { iconOnlyClosed: true } })
    const selected = wrapper.find('.selected-locale')
    expect(selected.exists()).toBe(true)
    const label = selected.find('span')
    expect(label.exists()).toBe(false)
  })
})

