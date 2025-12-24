import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import { setupServer } from 'msw/node'
import { http, HttpResponse } from 'msw'
import { useEntityFieldOptions } from '../entityQueries'
import { QueryClient, VueQueryPlugin } from '@tanstack/vue-query'
import { createApp, defineComponent } from 'vue'

const server = setupServer(
  http.get('/api/v1/lookups', ({ request }) => {
    const url = new URL(request.url)
    if (url.searchParams.get('filter[type]') === 'user_status') {
      return HttpResponse.json({ data: [ { lookup_id: 1, type: 'user_status', value: 'active', label: 'Ativo', display_order: 1, is_active: true } ], meta: {} })
    }
    return HttpResponse.json({ data: [], meta: {} })
  })
)

describe('useEntityFieldOptions', () => {
  beforeEach(() => {
    server.listen({ onUnhandledRequest: 'warn' })
  })

  afterEach(() => {
    server.resetHandlers()
  })

  afterEach(() => {
    server.close()
  })

  it('returns options for users.status', async () => {
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
    const Comp = defineComponent({
      setup() {
        const q = useEntityFieldOptions('users', 'status', { idMode: 'value', enabled: true })
        return { q }
      },
      template: '<div>{{ (q.data?.value||[]).map(o=>o.label).join(",") }}</div>'
    })
    const app = createApp(Comp)
    app.use(VueQueryPlugin, { queryClient: client })
    const root = document.createElement('div')
    document.body.appendChild(root)
    app.mount(root)
    // Aguarda mais tempo para a query completar
    await new Promise(r => setTimeout(r, 200))
    expect(root.textContent?.includes('Ativo')).toBe(true)
    app.unmount()
  })

  it('retorna array vazio para entidade/campo não mapeado', async () => {
    const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
    const Comp = defineComponent({
      setup() {
        const q = useEntityFieldOptions('nonexistent', 'field', { idMode: 'value', enabled: true })
        return { q }
      },
      template: '<div>{{ (q.data?.value||[]).length }}</div>'
    })
    const app = createApp(Comp)
    app.use(VueQueryPlugin, { queryClient: client })
    const root = document.createElement('div')
    document.body.appendChild(root)
    app.mount(root)
    await new Promise(r => setTimeout(r, 200))
    expect(root.textContent).toBe('0')
    app.unmount()
  })
})
