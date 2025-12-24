import { describe, it, expect, beforeEach, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useListUsers } from '../data/queries'
import { usersKeys } from '../data/keys'
import { http } from '@services/http'
import { setupServer } from 'msw/node'
import { http, HttpResponse } from 'msw'
import * as api from '../data/api'
import { QueryClient, VueQueryPlugin } from '@tanstack/vue-query'
import { createApp, defineComponent } from 'vue'
import { mount } from '@vue/test-utils'
import { useUsersCatalog } from '../catalog/users.store'

const server = setupServer(
  http.get('/api/users', () => {
    return HttpResponse.json({
      data: [
        // ⚠️ NOTA: API retorna membership data, não business_id diretamente
        { id: 1, name: 'A', email: 'a@a.com', membership: { membership_id: 1, business_id: 1, role_id: 1 } },
        { id: 2, name: 'B', email: 'b@b.com', membership: { membership_id: 2, business_id: 1, role_id: 1 } }
      ],
      meta: { total: 2, per_page: 10, current_page: 1 }
    })
  })
)

describe('users queries', () => {
  beforeEach(() => {
    const pinia = createPinia()
    setActivePinia(pinia)
    server.listen()
  })

  it('useListUsers populates catalog and index', async () => {
    const businessId = 1
    const params = { page: 1, per_page: 10 }
    const Comp = defineComponent({
      setup() {
        const q = useListUsers(businessId, params)
        return { q }
      }
    })
    const client = new QueryClient()
    const pinia = createPinia()
    setActivePinia(pinia)
    const wrapper = mount(Comp, { global: { plugins: [[VueQueryPlugin, { queryClient: client }], pinia] } })
    const store = useUsersCatalog()
    // aguardar hidratação
    await Promise.resolve()
    await new Promise(r => setTimeout(r, 200))
    expect(wrapper.vm.q.data?.value?.ids).toEqual([1,2])
    expect(store.byId.get(1)?.name).toBe('A')
    const idx = store.getIndex(usersKeys.list(businessId, params))
    expect(idx?.ids).toEqual([1,2])
  })
})
    vi.spyOn(api, 'listUsers').mockResolvedValue({
      users: [
        // ⚠️ NOTA: API retorna membership data, não business_id diretamente
        { id: 1, name: 'A', email: 'a@a.com', membership: { membership_id: 1, business_id: 1, role_id: 1 } },
        { id: 2, name: 'B', email: 'b@b.com', membership: { membership_id: 2, business_id: 1, role_id: 1 } }
      ],
      meta: { total: 2, per_page: 10, current_page: 1 }
    } as any)
