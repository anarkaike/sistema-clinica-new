import { mount } from '@vue/test-utils'
import { describe, it, expect, vi } from 'vitest'

vi.mock('@/modules/auto/entities', () => {
  const update = vi.fn().mockResolvedValue({})
  return {
    __esModule: true,
    autoModules: {
      businesses: {
        api: { update }
      }
    },
    update
  }
})
vi.mock('vue-i18n', () => ({ useI18n: () => ({ t: (s: string) => s }) }))

import GeneralSettingsTab from '../GeneralSettingsTab.vue'
import { nextTick } from 'vue'

describe('GeneralSettingsTab onColorChange', () => {
  it('não dispara update quando valor não muda e dispara quando muda', async () => {
    const business = { business_id: 4, id: 4, colors: { brand: '#000000' } }
    const wrapper = mount(GeneralSettingsTab, {
      props: { business, businessId: 4 },
      global: {
        stubs: {
          Card: { template: '<div><slot /></div>' },
          FormField: { template: '<input />' },
          FieldUpload: { template: '<div />' }
        }
      }
    })
    await nextTick()
    const vm: any = wrapper.vm
    const mod = await import('@/modules/auto/entities')
    const update = (mod as any).update as any
    await vm.onColorChange('brand', '#000000')
    await nextTick()
    expect(update).toHaveBeenCalledTimes(0)
    await vm.onColorChange('brand', '#111111')
    await new Promise(r => setTimeout(r, 350))
    expect(update).toHaveBeenCalledTimes(1)
  })
})
