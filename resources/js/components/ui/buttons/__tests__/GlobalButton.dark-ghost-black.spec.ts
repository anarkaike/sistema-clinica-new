import { mount } from '@vue/test-utils'
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import GlobalButton from '../GlobalButton.vue'

describe('GlobalButton dark ghost black', () => {
  const el = document.documentElement
  beforeEach(() => { el.classList.add('dark') })
  afterEach(() => { el.classList.remove('dark') })

  function mountWithStubs(){
    return mount(GlobalButton, {
      props: { label: 'black', color: 'black', appearance: 'ghost' },
      global: {
        stubs: {
          Icon: { template: '<i />' },
          'a-button': { name: 'a-button', template: '<button v-bind="$attrs"><slot /><slot name="icon" /></button>' }
        }
      }
    })
  }

  it('usa texto/ícone cinza no ghost dark', async () => {
    const w = mountWithStubs()
    await w.vm.$nextTick()
    const btn = w.find('button')
    const color = (btn.element as HTMLButtonElement).style.color.toLowerCase()
    expect(['rgb(156, 163, 175)','rgb(229, 231, 235)','rgb(255, 255, 255)']).toContain(color)
  })
})

