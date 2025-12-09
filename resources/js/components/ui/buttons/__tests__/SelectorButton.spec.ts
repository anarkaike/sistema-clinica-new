import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Antd from 'ant-design-vue'
import SelectorButton from '../SelectorButton.vue'

const types = [
  { value: 'a', label: 'Alpha' },
  { value: 'b', label: 'Beta' },
  { value: 'g', label: 'Gamma' },
]

describe('SelectorButton', () => {
  it('single: renderiza label atual para value e tipos', () => {
    const w = mount(SelectorButton, { props: { value: 'a', types }, global: { plugins: [Antd] } })
    expect(w.text()).toContain('Alpha')
  })

  it('multiple: apply() retorna o array atual de value', async () => {
    const w = mount(SelectorButton, { props: { multiple: true, value: ['a','b'], types }, global: { plugins: [Antd] } })
    await w.vm.apply()
    const ev = w.emitted('select')
    const arr = ev && ev[0][0]
    expect(Array.isArray(arr)).toBe(true)
    expect(arr).toContain('a')
    expect(arr).toContain('b')
  })
})
