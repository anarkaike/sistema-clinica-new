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

describe('LocaleSwitcher cores customizadas', () => {
  it('aplica backgroundColor e textColor via props', () => {
    const wrapper = mount(LocaleSwitcher, { props: { backgroundColor: '#123456', textColor: '#654321' } })
    const el = wrapper.find('.selected-locale')
    const style = el.attributes('style') || ''
    expect(style).toContain('background-color: rgb(18, 52, 86)')
    expect(style).toContain('color: rgb(101, 67, 33)')
  })
})
