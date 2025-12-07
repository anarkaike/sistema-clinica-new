import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import Tabs from '../ui/Tabs.vue'

describe('Tabs', () => {
  it('emits selection', async () => {
    const items = [{ label: 'A', value: 'a' }, { label: 'B', value: 'b' }]
    const wrapper = mount(Tabs, { props: { items, value: 'a' } })
    await wrapper.findAll('button')[1].trigger('click')
    expect(wrapper.emitted()['update:value'][0]).toEqual(['b'])
  })
})