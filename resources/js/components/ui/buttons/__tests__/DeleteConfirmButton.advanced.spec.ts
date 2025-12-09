import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Antd from 'ant-design-vue'
import DeleteConfirmButton from '../DeleteConfirmButton.vue'
import GlobalButton from '../GlobalButton.vue'

describe('DeleteConfirmButton advanced', () => {
  it('propaga confirmText padrão para GlobalButton', () => {
    const w = mount(DeleteConfirmButton, { global: { plugins: [Antd] } })
    const gb = w.findComponent(GlobalButton)
    expect(gb.exists()).toBe(true)
    expect(gb.props('confirmText')).toContain('Deseja realmente excluir?')
  })

  it('aceita confirmText customizado e oculta label com onlyicon', () => {
    const w = mount(DeleteConfirmButton, { props: { confirmText: 'Confirma?', onlyicon: true }, global: { plugins: [Antd] } })
    const gb = w.findComponent(GlobalButton)
    expect(gb.props('confirmText')).toBe('Confirma?')
    expect(w.text()).not.toContain('Excluir')
  })
})

