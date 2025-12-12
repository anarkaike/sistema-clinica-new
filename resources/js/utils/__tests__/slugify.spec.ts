import { describe, it, expect } from 'vitest'
import { slugify } from '../../utils/slugify'

describe('slugify', () => {
  it('remove acentos e espaços, deixando hífens únicos', () => {
    expect(slugify('Clínica São João 24h')).toBe('clinica-sao-joao-24h')
    expect(slugify('  Clínica   Geral  ')).toBe('clinica-geral')
    expect(slugify('A&B Serviços')).toBe('ab-servicos')
  })
})
