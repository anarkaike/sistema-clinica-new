import { describe, it, expect } from 'vitest'
import { createApp } from 'vue'
import Antd from 'ant-design-vue'

describe('Ant Design Vue plugin', () => {
  it('instala sem lançar erro', () => {
    const app = createApp({})
    expect(() => app.use(Antd)).not.toThrow()
  })
})
