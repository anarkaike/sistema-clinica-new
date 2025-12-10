import { mount } from '@vue/test-utils'
import PaginationBar from '../PaginationBar.vue'
import { i18n } from '../../../i18n'

test('PaginationBar renders i18n labels', async () => {
  const wrapper = mount(PaginationBar, {
    global: { plugins: [i18n] },
    props: { page: 1, pages: 5, pageSize: 10 }
  })
  expect(wrapper.text()).toContain('Página')
  expect(wrapper.text()).toContain('Itens por página')
})
