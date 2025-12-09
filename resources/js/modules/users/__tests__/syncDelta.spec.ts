import { describe, it, expect, beforeEach } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { setupServer } from 'msw/node'
import { http, HttpResponse } from 'msw'
import { QueryClient, VueQueryPlugin } from '@tanstack/vue-query'
import { createApp, defineComponent } from 'vue'
import { mount } from '@vue/test-utils'
import { useUsersCatalog } from '../catalog/users.store'
import { useSyncDelta } from '../data/queries'

const server = setupServer(
  http.get('/api/users/sync', () => {
    return HttpResponse.json({
      changed: [
        { id: 1, business_id: 1, name: 'A', email: 'a@a.com' }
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
    setActivePinia(createPinia())
    server.listen()
    const app = createApp({})
    const client = new QueryClient()
    app.use(VueQueryPlugin, { queryClient: client })
  })

  it('aplica changed e deleted no catálogo', async () => {
    const Comp = defineComponent({
      setup() {
        useSyncDelta(1, { updated_since: '2024-12-31T00:00:00Z', params: {} })
        return () => null
      }
    })
    mount(Comp, { global: { plugins: [VueQueryPlugin, createPinia()] } })

    await new Promise(r => setTimeout(r, 10))
    const store = useUsersCatalog()
    expect(store.byId.get(1)?.name).toBe('A')
    expect(store.byId.has(2)).toBe(false)
  })
})

