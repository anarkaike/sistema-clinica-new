import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import FilterDropdown from '../FilterDropdown.vue'

describe('FilterDropdown', () => {
  it('abre e mostra categorias e painel', async () => {
    const wrapper = mount(FilterDropdown, { attachTo: document.body })
    await wrapper.find('button').trigger('click')
    const menu = document.body.querySelector('.grid')
    expect(menu).toBeTruthy()
    const cats = wrapper.findAll('button').filter(b => b.text().includes('Resumo') || b.text().includes('Status'))
    expect(cats.length).toBeGreaterThan(0)
  })

  it('seleciona opção e emite update:modelValue', async () => {
    const wrapper = mount(FilterDropdown, { attachTo: document.body })
    await wrapper.find('button').trigger('click')
    const statusBtn = wrapper.findAll('button').find(b => b.text() === 'Status')
    await statusBtn?.trigger('click')
    const opt = wrapper.findAll('button').find(b => b.text().includes('Confirmado'))
    await opt?.trigger('click')
    const emits = wrapper.emitted('update:modelValue')
    expect(emits).toBeTruthy()
    expect(emits?.[0]?.[0]?.status).toBe('confirmado')
  })
})