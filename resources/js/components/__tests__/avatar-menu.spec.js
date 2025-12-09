import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import AvatarMenu from '../ui/AvatarMenu.vue'

global.ResizeObserver = class { observe(){} unobserve(){} disconnect(){} }

describe('AvatarMenu', () => {
  it('shows user name in menu', async () => {
    const wrapper = mount(AvatarMenu, { props: { user: { name: 'Demo Admin', email: 'demo@clinic' } } })
    await wrapper.find('button').trigger('click')
    expect(wrapper.html()).toMatch('Demo Admin')
    expect(wrapper.html()).toMatch('Perfil')
  })

  it('aplica classes de light e dark no avatar', async () => {
    const wrapper = mount(AvatarMenu, { props: { user: { name: 'A B' } } })
    const btn = wrapper.find('button')
    const cls = btn.classes()
    expect(cls).toContain('bg-neutral-200')
    expect(cls).toContain('text-neutral-700')
    expect(cls.join(' ')).toContain('dark:bg-slate-800')
    expect(cls.join(' ')).toContain('dark:text-slate-950')
  })
})
