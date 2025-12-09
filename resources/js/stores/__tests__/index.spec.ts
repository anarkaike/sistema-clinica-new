import { describe, it, expect } from 'vitest'
import { pinia } from '../index'
import { defineStore } from 'pinia'

describe('stores/index', () => {
  it('exporta uma instância de Pinia funcional', () => {
    const useX = defineStore('x', { state: () => ({ a: 1 }) })
    const store = useX(pinia)
    expect(store.a).toBe(1)
  })
})
