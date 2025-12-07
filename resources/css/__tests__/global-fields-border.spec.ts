import { describe, it, expect } from 'vitest'
import { readFileSync } from 'fs'
import { join } from 'path'

describe('CSS global de campos', () => {
  it('define borda suave para inputs, selects e textareas', () => {
    const css = readFileSync(join(__dirname, '..', 'app.css'), 'utf-8')
    expect(css).toContain(':where(input, select, textarea)')
    expect(css).toMatch(/border:\s*1px\s*solid\s*#e6e7eb/)
  })
})