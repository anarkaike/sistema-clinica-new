import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import Index from '../Index.vue'

describe('Agenda/Index', () => {
  const stubs = {
    AppShell: { template: '<div><slot /></div>' },
    Card: { template: '<div><slot name="title"></slot><slot name="actions"></slot><div class="card"><slot /></div></div>' },
    SearchBar: { template: '<input class="search-bar" />' },
    FilterDropdown: { template: '<div class="filter-dropdown" />' },
    MiniMonth: { template: '<div class="mini-month" />' },
    OccupancyList: { template: '<div />' },
    StatusLegend: { template: '<div />' },
    ClinicCalendar: { template: '<div class="calendar" />' },
    Icon: { template: '<i />' },
  }

  it('posiciona busca dentro de um card na área da direita', () => {
    const wrapper = mount(Index, { global: { stubs } })
    const searchInCard = wrapper.find('.card .search-bar')
    expect(searchInCard.exists()).toBe(true)
  })

  it('aba ativa possui fundo azul e texto branco', async () => {
    const wrapper = mount(Index, { global: { stubs } })
    const buttons = wrapper.findAll('button')
    const weekBtn = buttons.find(b => b.text() === 'Visualização da Semana')
    expect(weekBtn?.classes()).toContain('bg-blue-600')
    expect(weekBtn?.classes()).toContain('text-white')
  })
})