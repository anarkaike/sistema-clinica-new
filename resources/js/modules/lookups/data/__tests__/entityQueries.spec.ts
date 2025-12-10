import { describe, it, expect } from 'vitest'
import { setupServer } from 'msw/node'
import { http, HttpResponse } from 'msw'
import { useEntityFieldOptions } from '../entityQueries'
import { QueryClient, VueQueryPlugin } from '@tanstack/vue-query'
import { createApp, defineComponent } from 'vue'

const server = setupServer(
  http.get('/api/v1/lookups', ({ request }) => {
    const url = new URL(request.url)
    if (url.searchParams.get('filter[type]') === 'user_status') {
      return HttpResponse.json({ data: [ { lookup_id: 1, type: 'user_status', value: 'active', label: 'Ativo' } ], meta: {} })
    }
    return HttpResponse.json({ data: [], meta: {} })
  })
)

describe('useEntityFieldOptions', () => {
  it('returns options for users.status', async () => {
    server.listen()
    const client = new QueryClient()
    const Comp = defineComponent({
      setup() {
        const q = useEntityFieldOptions('users', 'status', { idMode: 'value' })
        return { q }
      },
      template: '<div>{{ (q.data?.value||[]).map(o=>o.label).join(",") }}</div>'
    })
    const app = createApp(Comp)
    app.use(VueQueryPlugin, { queryClient: client })
    const root = document.createElement('div')
    document.body.appendChild(root)
    app.mount(root)
    await new Promise(r => setTimeout(r, 50))
    expect(root.textContent?.includes('Ativo')).toBe(true)
    app.unmount()
    server.close()
  })
})
