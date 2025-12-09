import { describe, it, expect, beforeEach } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useListUsers } from '../data/queries'
import { usersKeys } from '../data/keys'
import { http } from '../../../services/http'
import { setupServer } from 'msw/node'
import { http, HttpResponse } from 'msw'
import { QueryClient, VueQueryPlugin } from '@tanstack/vue-query'
import { createApp, defineComponent } from 'vue'
import { mount } from '@vue/test-utils'
import { useUsersCatalog } from '../catalog/users.store'

const server = setupServer(
  http.get('/api/users', () => {
    return HttpResponse.json({
      data: [
        { id: 1, business_id: 1, name: 'A', email: 'a@a.com' },
        { id: 2, business_id: 1, name: 'B', email: 'b@b.com' }
      ],
      meta: { total: 2, per_page: 10, current_page: 1 }
    })
  })
)

describe('users queries', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
    server.listen()
    const app = createApp({})
    const client = new QueryClient()
    app.use(VueQueryPlugin, { queryClient: client })
  })

  it('useListUsers populates catalog and index', async () => {
    const businessId = 1
    const params = { page: 1, per_page: 10 }
    const Comp = defineComponent({
      setup() {
        useListUsers(businessId, params)
        return () => null
      }
    })
    mount(Comp, { global: { plugins: [VueQueryPlugin, createPinia()] } })
    const store = useUsersCatalog()
    // aguardar hidratação
    await new Promise(r => setTimeout(r, 10))
    expect(store.byId.get(1)?.name).toBe('A')
    const idx = store.getIndex(usersKeys.list(businessId, params))
    expect(idx?.ids).toEqual([1,2])
  })
})
