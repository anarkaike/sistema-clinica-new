import { describe, it, expect } from 'vitest'
import enUS from '../en-US'
import ptBR from '../pt-BR'

describe('i18n messages structure', () => {
  it('en-US common has merged keys', () => {
    expect(enUS.common.searchPlaceholder).toBe('Search appointments and times...')
    expect(enUS.common.user).toBe('User')
  })

  it('pt-BR filters has extended keys without duplication', () => {
    expect(ptBR.filters.title).toBe('Filtros')
    expect(ptBR.filters.searchPlaceholder).toBe('Buscar...')
    expect(ptBR.filters.noneActive).toBe('Nenhum filtro ativo')
    expect(ptBR.filters.summary).toBe('Resumo')
  })
})
