import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import dayjs from 'dayjs'
import PeriodPickerButton from '../PeriodPickerButton.vue'

describe('PeriodPickerButton seleção e fechamento', () => {
  function mountWithStubs(initial?: any){
    return mount(PeriodPickerButton, {
      props: { modelValue: initial || { start: null, end: null, key: 'custom' } },
      global: {
        stubs: {
          GlobalButton: { template: '<div><slot name="popover" /></div>' },
          'a-range-picker': {
            name: 'a-range-picker',
            emits: ['change','calendarChange','update:open'],
            template: '<div />'
          },
          Icon: { template: '<i />' }
        }
      }
    })
  }

  it('emite update:modelValue com Dayjs ao selecionar duas datas', async () => {
    const w = mountWithStubs()
    await w.vm.$nextTick()
    w.findComponent({ name: 'a-range-picker' }).vm.$emit('calendarChange', [dayjs('2025-12-01'), dayjs('2025-12-05')], ['2025-12-01','2025-12-05'])
    const evts = w.emitted('update:modelValue')
    expect(evts).toBeTruthy()
    const payload = evts![0][0] as any
    expect(payload.start instanceof Date).toBe(true)
    expect(payload.end instanceof Date).toBe(true)
  })

  it('emite update:modelValue quando receber strings (valueFormat aplicado)', async () => {
    const w = mountWithStubs()
    await w.vm.$nextTick()
    w.findComponent({ name: 'a-range-picker' }).vm.$emit('change', [null, null], ['2025-11-01','2025-11-10'])
    const evts = w.emitted('update:modelValue')
    expect(evts).toBeTruthy()
    const payload = evts![0][0] as any
    expect(payload.start instanceof Date).toBe(true)
    expect(payload.end instanceof Date).toBe(true)
  })

  it('aplica preset e emite update:modelValue', async () => {
    const w = mountWithStubs()
    await w.vm.$nextTick()
    const btn = w.findAll('button').find(b => /Últimos 7 dias/.test(b.text()))
    expect(btn).toBeTruthy()
    await (btn as any).trigger('click')
    const evts = w.emitted('update:modelValue')
    expect(evts).toBeTruthy()
    const payload = evts!.pop()![0] as any
    expect(payload.start instanceof Date).toBe(true)
    expect(payload.end instanceof Date).toBe(true)
  })
})

