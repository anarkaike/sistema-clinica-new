import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import Antd from 'ant-design-vue'
import GlobalButton from '../GlobalButton.vue'

describe('GlobalButton form submit', () => {
  it('atribui htmlType=submit ao botão interno', async () => {
    const onSubmit = vi.fn()
    const Comp = {
      components: { GlobalButton },
      setup() { return { onSubmit } },
      template: '<form @submit.prevent="onSubmit"><GlobalButton type="submit" label="Enviar" /></form>'
    }
    const w = mount(Comp, { global: { plugins: [Antd] } })
    const btn = w.find('button')
    expect(btn.attributes('type')).toBe('submit')
  })
})
