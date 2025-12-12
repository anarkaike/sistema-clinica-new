import { describe, it, expect, vi } from 'vitest'
import { QueryClient, VueQueryPlugin } from '@tanstack/vue-query'
import { createApp, defineComponent } from 'vue'
import { mount } from '@vue/test-utils'
import { useRefreshToken } from '../data/queries'
import * as api from '../data/api'

describe('auth queries', () => {
  it('useRefreshToken executa mutation e retorna payload', async () => {
    vi.spyOn(api, 'refreshToken').mockResolvedValueOnce({ token: 'new', refreshToken: 'rt2', expiresAt: 123 } as any)
    const Comp = defineComponent({
      setup() {
        const q = useRefreshToken()
        return { q }
      }
    })
    const client    = new QueryClient()
    const wrapper   = mount(Comp, { global: { plugins: [[VueQueryPlugin, { queryClient: client }]] } })
    const out       ß= await wrapper.vm.q.mutateAsync('rt')
    expect(out).toHaveProperty('token')
  })
})
