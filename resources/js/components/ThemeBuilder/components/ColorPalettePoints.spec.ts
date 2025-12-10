import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import ColorPalettePoints from './ColorPalettePoints.vue'

describe('ColorPalettePoints', () => {
  it('altera por padrão a cor do primeiro ponto do degrade', async () => {
    const wrapper = mount(ColorPalettePoints)
    const input = wrapper.get('[data-testid="gradient-color-input"]')
    await input.setValue('#ff0000')
    const stop0 = wrapper.get('[data-testid="gradient-stop-0"]').element as HTMLElement
    expect(getComputedStyle(stop0).color.toLowerCase()).toBe('rgb(255, 0, 0)')
  })

  it('ao clicar em outro ponto altera a cor do ponto selecionado', async () => {
    const wrapper = mount(ColorPalettePoints)
    await wrapper.get('[data-testid="gradient-stop-1"]').trigger('click')
    const input = wrapper.get('[data-testid="gradient-color-input"]')
    await input.setValue('#00ff00')
    const stop1 = wrapper.get('[data-testid="gradient-stop-1"]').element as HTMLElement
    expect(getComputedStyle(stop1).color.toLowerCase()).toBe('rgb(0, 255, 0)')
  })

  it('destaca o número do ponto selecionado', async () => {
    const wrapper = mount(ColorPalettePoints)
    const stop0 = wrapper.get('[data-testid="gradient-stop-0"]')
    expect(stop0.classes()).toContain('font-bold')
    await wrapper.get('[data-testid="gradient-stop-1"]').trigger('click')
    const stop1 = wrapper.get('[data-testid="gradient-stop-1"]')
    expect(stop1.classes()).toContain('font-bold')
  })
})
