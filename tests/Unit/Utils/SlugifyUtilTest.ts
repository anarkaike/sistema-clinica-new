import { describe, it, expect } from 'vitest'
import { slugify } from '@/utils/slugify'

describe('slugify utility', () => {
  it('deve converter para lowercase', () => {
    expect(slugify('TEST STRING')).toBe('test-string')
  })

  it('deve remover diacríticos', () => {
    expect(slugify('São Paulo')).toBe('sao-paulo')
    expect(slugify('José')).toBe('jose')
    expect(slugify('Müller')).toBe('muller')
  })

  it('deve substituir espaços por hífens', () => {
    expect(slugify('Minha Clinica Teste')).toBe('minha-clinica-teste')
  })

  it('deve remover caracteres especiais', () => {
    expect(slugify('Test@#$%String')).toBe('teststring')
    expect(slugify('Test!@#String')).toBe('teststring')
  })

  it('deve lidar com múltiplos hífens', () => {
    expect(slugify('Test---String')).toBe('test-string')
    expect(slugify('Test   String')).toBe('test-string')
  })

  it('deve lidar com string vazia', () => {
    expect(slugify('')).toBe('')
  })

  it('deve lidar com null ou undefined', () => {
    expect(slugify(null as any)).toBe('')
    expect(slugify(undefined as any)).toBe('')
  })

  it('deve preservar números', () => {
    expect(slugify('Clinica 123')).toBe('clinica-123')
  })

  it('deve lidar com caracteres unicode', () => {
    expect(slugify('Clínica São José')).toBe('clinica-sao-jose')
  })

  it('deve remover hífens no início e fim', () => {
    expect(slugify('-Test-')).toBe('test')
  })
})

