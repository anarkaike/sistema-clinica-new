import { describe, it, expect, beforeEach, vi } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'

vi.mock('../data/api', async () => {
  const actual = await vi.importActual('../data/api')
  return {
    ...actual,
    syncDelta: vi.fn(() => Promise.resolve({
      changed: [ { id: 1, name: 'A', email: 'a@a.com', membership: { membership_id: 1, business_id: 1, role_id: 1 } } ],
      deleted: [ { id: 2, deleted_at: '2024-01-01T00:00:00Z' } ],
      serverTime: '2025-01-01T00:00:00Z'
    }))
  }
})

import * as api from '../data/api'
import { QueryClient, VueQueryPlugin } from '@tanstack/vue-query'
import { defineComponent } from 'vue'
import { mount } from '@vue/test-utils'
import { useUsersCatalog } from '../catalog/users.store'
import { useSyncDelta } from '../data/queries'

describe('users sync delta', () => {
  beforeEach(() => {
    const pinia = createPinia()
    setActivePinia(pinia)
  })

  it('aplica changed e deleted no catálogo', async () => {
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

    const store = useUsersCatalog()
    expect(wrapper.vm.q.data?.value?.changedIds).toEqual([1])
    expect(store.byId.get(1)?.name).toBe('A')
    expect(store.byId.has(2)).toBe(false)
  })
})
