import { mount } from '@vue/test-utils'
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import IconsTab from '../IconsTab.vue'

describe('IconsTab dark styles', () => {
  const el = document.documentElement
  beforeEach(() => { el.classList.add('dark') })
  afterEach(() => { el.classList.remove('dark') })

  it('aplica fundo preto e ícones/texto brancos', async () => {
    const w = mount(IconsTab, {
      global: {
        stubs: {
          Icon: { template: '<svg class="w-10 h-10 dark:text-white" />' },
          'a-input': { name: 'a-input', template: '<input />' }
        }
      }
    })
    const wrappers = w.findAll('button')
    expect(wrappers.length).toBeGreaterThan(0)
    const container = w.findAll('div').find(d => (d.attributes('class')||'').includes('dark:bg-black'))
    expect(container).toBeTruthy()
    const btn = wrappers[0]
    const btnCls = btn.attributes('class') || ''
    expect(btnCls).toContain('dark:bg-black')
    const svg = btn.find('svg')
    expect(svg.exists()).toBe(true)
    const label = btn.find('span')
    expect((label.attributes('class')||'')).toContain('dark:text-white')
  })
})

