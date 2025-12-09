import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import CardAppearanceMatrix from '../CardAppearanceMatrix.vue'

describe('CardAppearanceMatrix', () => {
  it('renderiza 16 combinações header/card', () => {
    const wrapper = mount(CardAppearanceMatrix)
    const cards = wrapper.findAll('[data-testid="card-header"]')
    expect(cards.length).toBe(16)
  })
})

