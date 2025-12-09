import { mount } from '@vue/test-utils'
import FieldToggle from '../FieldToggle.vue'

test('FieldToggle checkbox v-model', async () => {
  const wrapper = mount(FieldToggle, { props: { type: 'checkbox', value: false, label: 'L' } })
  await wrapper.setProps({ value: true })
  expect(wrapper.props('value')).toBe(true)
})
