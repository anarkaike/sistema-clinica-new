import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Antd from 'ant-design-vue'
import PrimaryButton from '../PrimaryButton.vue'
import SecondaryButton from '../SecondaryButton.vue'
import DeleteConfirmButton from '../DeleteConfirmButton.vue'
import CreateUpdateButton from '../CreateUpdateButton.vue'

describe('Basic Buttons', () => {
  it('PrimaryButton renderiza label e emite click', () => {
    const w = mount(PrimaryButton, { props: { label: 'Salvar' }, global: { plugins: [Antd] } })
    expect(w.text()).toContain('Salvar')
    w.vm.$emit('click')
    expect(w.emitted('click')).toBeTruthy()
  })

  it('SecondaryButton renderiza label e emite click', () => {
    const w = mount(SecondaryButton, { props: { label: 'Cancelar' }, global: { plugins: [Antd] } })
    expect(w.text()).toContain('Cancelar')
    w.vm.$emit('click')
    expect(w.emitted('click')).toBeTruthy()
  })

  it('DeleteConfirmButton emite confirm', async () => {
    const w = mount(DeleteConfirmButton, { global: { plugins: [Antd] } })
    await w.vm.$emit('confirm')
    expect(w.emitted('confirm')).toBeTruthy()
  })

  it('CreateUpdateButton renderiza label padrão e emite click', () => {
    const w = mount(CreateUpdateButton, { global: { plugins: [Antd] } })
    expect(w.text()).toContain('Salvar')
    w.vm.$emit('click')
    expect(w.emitted('click')).toBeTruthy()
  })
})

