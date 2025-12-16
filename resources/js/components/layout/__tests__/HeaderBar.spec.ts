import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'
import HeaderBar from '../HeaderBar.vue'

vi.mock('vue-i18n', () => ({ useI18n: () => ({ t: (s: string) => s }) }))

describe('HeaderBar theme icon visibility', () => {
  it('tooltip has md:block and no !hidden', () => {
    const wrapper = mount(HeaderBar, {
      props: { user: {}, collapsed: false, title: '', subtitle: '', titleIcon: 'Moon' },
      global: {
        config: { compilerOptions: { isCustomElement: (tag: string) => tag.startsWith('a-') } },
        stubs: {
          SearchBar: { template: '<div />' },
          NotificationBell: { template: '<div />' },
          AvatarMenu: { template: '<div />' },
          Icon: { template: '<i />' },
          GlobalButton: { template: '<button />' },
          LocaleSwitcher: { template: '<div />' }
        }
      }
    })
    const html = wrapper.html()
    expect(html.includes('md:block')).toBe(true)
    expect(html.includes('!hidden')).toBe(false)
  })
})
