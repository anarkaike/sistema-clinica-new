import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import EntityFormPage from '../EntityFormPage.vue'

describe('EntityFormPage', () => {
  it('renderiza cabeçalho, alerts, campos e ações', async () => {
    const onSubmit = vi.fn()
    const onCancel = vi.fn()
    const wrapper = mount(EntityFormPage, {
      props: {
        title: 'Novo Registro',
        subtitle: 'Criar um novo registro',
        saving: false,
        success: 'Salvo com sucesso',
        error: '',
        onSubmit,
        onCancel,
      },
      slots: {
        fields: '<input class="field" />',
      },
      global: {
        stubs: {
          AppShell: { template: '<div><slot /></div>' },
          Card: { template: '<div><slot /></div>' },
          GlobalButton: { template: '<button class="btn" @click="$emit(\'click\')"></button>' },
        },
      },
    })
    expect(wrapper.text()).toContain('Novo Registro')
    expect(wrapper.text()).toContain('Criar um novo registro')
    expect(wrapper.text()).toContain('Salvo com sucesso')
    expect(wrapper.find('.field').exists()).toBe(true)
  })
})

