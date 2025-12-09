import { mount } from '@vue/test-utils'
import { describe, it, expect, beforeEach, afterEach } from 'vitest'
import GlobalButton from '../GlobalButton.vue'

describe('GlobalButton dark outline black', () => {
  const el = document.documentElement
  beforeEach(() => {
    el.classList.add('dark')
  })
  afterEach(() => {
    el.classList.remove('dark')
  })

  function mountWithStubs(){
    return mount(GlobalButton, {
      props: { label: 'black', color: 'black', appearance: 'outline' },
      global: {
        stubs: {
          Icon: { template: '<i />' },
          'a-button': { name: 'a-button', template: '<button v-bind="$attrs"><slot /><slot name="icon" /></button>' }
        }
      }
    })
  }

  it('aplica cor e borda mais claras para outline no dark', async () => {
    const w = mountWithStubs()
    await w.vm.$nextTick()
    const btn = w.find('button')
    const style = (btn.element as HTMLButtonElement).style
    expect(style.color).toBeTruthy()
    expect(style.borderColor).toBeTruthy()
    const color = style.color.toLowerCase()
    const border = style.borderColor.toLowerCase()
    expect(['rgb(229, 231, 235)','rgb(255, 255, 255)']).toContain(color)
    expect(['rgb(156, 163, 175)','rgb(229, 231, 235)','rgb(255, 255, 255)']).toContain(border)
  })
})
