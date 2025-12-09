import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Antd from 'ant-design-vue'
import PrimaryButton from '../PrimaryButton.vue'
import SecondaryButton from '../SecondaryButton.vue'

describe('Primary/Secondary onlyicon', () => {
  it('PrimaryButton oculta label com onlyicon', () => {
    const w = mount(PrimaryButton, { props: { label: 'Salvar', onlyicon: true }, global: { plugins: [Antd] } })
    expect(w.text()).not.toContain('Salvar')
  })

  it('SecondaryButton oculta label com onlyicon', () => {
    const w = mount(SecondaryButton, { props: { label: 'Cancelar', onlyicon: true }, global: { plugins: [Antd] } })
    expect(w.text()).not.toContain('Cancelar')
  })
})

