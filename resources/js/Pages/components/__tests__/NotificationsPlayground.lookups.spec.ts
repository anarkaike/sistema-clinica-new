import { mount } from '@vue/test-utils'
import Comp from '../NotificationsTab/NotificationsPlayground.vue'
import { setupServer } from 'msw/node'
import { http, HttpResponse } from 'msw'

const server = setupServer(
  http.get('/api/v1/lookups', ({ request }) => {
    const url = new URL(request.url)
    const type = url.searchParams.get('filter[type]')
    if (type === 'notification_category') {
      return HttpResponse.json({ data: [ { lookup_id: 1, type, value: 'appointments', label: 'Agenda' } ], meta: {} })
    }
    if (type === 'notification_subcategory') {
      return HttpResponse.json({ data: [ { lookup_id: 2, type, value: 'generic', label: 'Genérica' } ], meta: {} })
    }
    return HttpResponse.json({ data: [], meta: {} })
  })
)

describe('NotificationsPlayground lookups', () => {
  beforeAll(() => { server.listen() })
  afterAll(() => { server.close() })
  it('renders category and subcategory options from lookups', async () => {
    const wrapper = mount(Comp, {
      global: {
        stubs: {
          Card: { template: '<div><slot /></div>' },
          'a-select': { props: ['value','options'], template: '<div class="select-stub">{{ (options||[]).map(o=>o.label).join(",") }}</div>' },
          'a-input-number': true,
          'a-switch': true,
          'a-input': true,
          'a-button': true
        }
      }
    })
    await new Promise(r => setTimeout(r, 50))
    const stubs = wrapper.findAll('.select-stub')
    const texts = stubs.map(s => s.text())
    const hasCategory = texts.some(t => t.includes('Agenda'))
    const hasSubcategory = texts.some(t => t.includes('Genérica'))
    expect(hasCategory).toBe(true)
    expect(hasSubcategory).toBe(true)
  })
})
