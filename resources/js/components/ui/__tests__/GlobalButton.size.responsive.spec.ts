import { mount } from '@vue/test-utils'
import GlobalButton from '../buttons/GlobalButton.vue'

test('GlobalButton md usa texto menor no mobile e maior no sm+', async () => {
  const wrapper = mount(GlobalButton, { props: { label: 'Teste', size: 'md' } })
  const html = wrapper.html()
  expect(html.includes('text-sm')).toBe(true)
  expect(html.includes('sm:text-base')).toBe(true)
})

test('GlobalButton lg aplica text-base e sm:text-lg', async () => {
  const wrapper = mount(GlobalButton, { props: { label: 'Teste', size: 'lg' } })
  const html = wrapper.html()
  expect(html.includes('text-base')).toBe(true)
  expect(html.includes('sm:text-lg')).toBe(true)
})
