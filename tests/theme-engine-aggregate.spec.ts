import { describe, it, expect } from 'vitest'
import { toCssVarsAll } from '../resources/js/utils/themeEngine'

describe('themeEngine toCssVarsAll', () => {
  it('aggregates default, header and footer blocks into vars', () => {
    const cm = {
      default: { bg: '#111', text: '#eee', border: '#333', gradient: [{ color:'#111', position:0 },{ color:'#222', position:100 }], gradientAngle: 15 },
      header: { bg: '#444', text: '#fff', border: '#666', gradient: [{ color:'#444', position:0 },{ color:'#555', position:100 }], gradientAngle: 25 },
      footer: { bg: '#777', text: '#000' }
    }
    const vars = toCssVarsAll(cm)
    expect(vars['--ui-bg']).toBe('#111')
    expect(vars['--btn-base']).toBe('#111')
    expect(vars['--card-base']).toBe('#111')
    expect(vars['--card-header-base']).toBe('#444')
    expect(vars['--badge-bg']).toBe('#777')
    expect(vars['--ui-grad-angle']).toBe('15deg')
    expect(vars['--card-header-grad-angle']).toBe('25deg')
  })
})

