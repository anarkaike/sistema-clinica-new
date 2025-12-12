import { mount } from '@vue/test-utils'
import RegisterForm from '../RegisterForm.vue'
import { VueQueryPlugin } from '@tanstack/vue-query'
import { queryClient } from '../../../../app/bootstrap/queryClient'
import { pinia } from '../../../../stores'
import { i18n } from '../../../../i18n'
import { vi } from 'vitest'

vi.mock('@inertiajs/vue3', () => ({
  usePage: () => ({ props: { errors: {} } })
}))

test('ordem mobile: submit acima e back abaixo; desktop mantém ordem original', async () => {
  const wrapper = mount(RegisterForm, { global: { plugins: [[VueQueryPlugin, { queryClient }], pinia, i18n] } })
  const container = wrapper.find('div.flex')
  const html = container.html()
  expect(html.includes('flex-col')).toBe(true)
  expect(html.includes('sm:flex-row')).toBe(true)

  const buttons = wrapper.findAllComponents({ name: 'GlobalButton' })
  expect(buttons.length).toBeGreaterThanOrEqual(2)
  const back = buttons[0]
  const submit = buttons[1]
  const backHtml = back.html()
  const submitHtml = submit.html()
  expect(backHtml.includes('order-2')).toBe(true)
  expect(backHtml.includes('sm:order-1')).toBe(true)
  expect(submitHtml.includes('order-1')).toBe(true)
  expect(submitHtml.includes('sm:order-2')).toBe(true)
})
