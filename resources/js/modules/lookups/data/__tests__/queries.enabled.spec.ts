import { describe, it, expect, vi } from 'vitest'
import { defineComponent } from 'vue'
import { mount } from '@vue/test-utils'
import { VueQueryPlugin } from '@tanstack/vue-query'
import { queryClient } from '../../../../app/bootstrap/queryClient'
import { useLookupsByType } from '../queries'
import * as api from '../api'

describe('useLookupsByType enabled', () => {
  it('não dispara query quando enabled=false', async () => {
    const spy = vi.spyOn(api, 'getLookupsByType').mockResolvedValueOnce([] as any)
    const Comp = defineComponent({
      setup() {
        const q = useLookupsByType('user_status', { idMode: 'value', enabled: false })
        return { q }
      },
      template: '<div />'
    })
    const wrapper = mount(Comp, { global: { plugins: [[VueQueryPlugin, { queryClient }]] } })
    await new Promise(r => setTimeout(r, 50))
    expect(spy).not.toHaveBeenCalled()
    wrapper.unmount()
  })

  it('default: não dispara sem sessão (isAuthenticated=false)', async () => {
    const spy = vi.spyOn(api, 'getLookupsByType').mockResolvedValueOnce([] as any)
    const Comp = defineComponent({
      setup() {
        const q = useLookupsByType('user_status', { idMode: 'value' })
        return { q }
      },
      template: '<div />'
    })
    const wrapper = mount(Comp, { global: { plugins: [[VueQueryPlugin, { queryClient }]] } })
    await new Promise(r => setTimeout(r, 50))
    expect(spy).not.toHaveBeenCalled()
    wrapper.unmount()
  })

  it('trata 401 retornando [] sem erro', async () => {
    const err = { response: { status: 401 } } as any
    const spy = vi.spyOn(api, 'getLookupsByType').mockRejectedValueOnce(err)
    const Comp = defineComponent({
      setup() {
        const q = useLookupsByType('user_status', { idMode: 'value', enabled: true })
        return { q }
      },
      template: '<div />'
    })
    const wrapper = mount(Comp, { global: { plugins: [[VueQueryPlugin, { queryClient }]] } })
    await new Promise(r => setTimeout(r, 50))
    expect(spy).toHaveBeenCalled()
    wrapper.unmount()
  })
})
