import { describe, it, expect, beforeEach, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { setupServer } from 'msw/node'
import { http, HttpResponse } from 'msw'
import * as api from '../data/api'
import { QueryClient, VueQueryPlugin } from '@tanstack/vue-query'
import { createApp, defineComponent, nextTick } from 'vue'
import { mount } from '@vue/test-utils'
import { useUsersCatalog } from '../catalog/users.store'
import { useSyncDelta } from '../data/queries'

const server = setupServer(
  http.get('/v1/users/sync', () => {
    return HttpResponse.json({
      changedIds: [1],
      changed: [
        // ⚠️ NOTA: API retorna membership data, não business_id diretamente
        { id: 1, name: 'A', email: 'a@a.com', membership: { membership_id: 1, business_id: 1, role_id: 1 } }
      ],
      deleted: [
        { id: 2, deleted_at: '2024-01-01T00:00:00Z' }
      ],
      serverTime: '2025-01-01T00:00:00Z'
    })
  })
)

describe('users sync delta', () => {
  beforeEach(() => {
    const pinia = createPinia()
    setActivePinia(pinia)
    server.listen()
  })

  it('aplica changed e deleted no catálogo', async () => {
    vi.spyOn(api, 'syncDelta').mockResolvedValue({
      changedIds: [1],
      changed: [ { id: 1, name: 'A', email: 'a@a.com', membership: { membership_id: 1, business_id: 1, role_id: 1 } } ],
      deleted: [ { id: 2, deleted_at: '2024-01-01T00:00:00Z' } ],
      serverTime: '2025-01-01T00:00:00Z'
    } as any)
    const Comp = defineComponent({
      setup() {
        const q = useSyncDelta(1, { updated_since: '2024-12-31T00:00:00Z', params: {} })
        return { q }
      }
    })
    const client = new QueryClient()
    const pinia = createPinia()
    setActivePinia(pinia)
    const wrapper = mount(Comp, { global: { plugins: [[VueQueryPlugin, { queryClient: client }], pinia] } })

    await wrapper.vm.q.refetch()
    await nextTick()

    await Promise.resolve()
    await new Promise(r => setTimeout(r, 200))
    const store = useUsersCatalog()
    expect(wrapper.vm.q.data?.value?.changedIds).toEqual([1])
    expect(store.byId.get(1)?.name).toBe('A')
    expect(store.byId.has(2)).toBe(false)
  })
})
    vi.spyOn(api, 'syncDelta').mockResolvedValue({
      // ⚠️ NOTA: API retorna membership data, não business_id diretamente
      changed: [ { id: 1, name: 'A', email: 'a@a.com', membership: { membership_id: 1, business_id: 1, role_id: 1 } } ],
      deleted: [ { id: 2, deleted_at: '2024-01-01T00:00:00Z' } ],
      serverTime: '2025-01-01T00:00:00Z'
    } as any)
