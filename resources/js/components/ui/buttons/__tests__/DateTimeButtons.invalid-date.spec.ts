import { mount } from '@vue/test-utils'
import { describe, it, expect } from 'vitest'
import DatePickerButton from '../DatePickerButton.vue'
import TimePickerButton from '../TimePickerButton.vue'

describe('Date/Time buttons não exibem "Invalid Date"', () => {
  it('DatePickerButton label seguro quando valor inválido', () => {
    const w = mount(DatePickerButton, {
      props: { modelValue: 'not-a-date' },
      global: { stubs: { GlobalButton: { template: '<button><slot name="popover"></slot></button>' }, Icon: { template: '<i />' }, 'a-date-picker': { template: '<div />' }, 'a-button': { template: '<button />' } } }
    })
    const html = w.html()
    expect(html.includes('Invalid Date')).toBe(false)
  })

  it('TimePickerButton label seguro quando valor inválido', () => {
    const w = mount(TimePickerButton, {
      props: { value: '99:99' },
      global: { stubs: { GlobalButton: { template: '<button><slot name="popover"></slot></button>' }, Icon: { template: '<i />' }, 'a-time-picker': { template: '<div />' }, 'a-button': { template: '<button />' } } }
    })
    const html = w.html()
    expect(html.includes('Invalid Date')).toBe(false)
  })
})

