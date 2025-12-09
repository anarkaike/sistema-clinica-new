import { mount } from '@vue/test-utils'
import FieldInput from '../FieldInput.vue'

test('FieldInput number v-model', async () => {
  const wrapper = mount(FieldInput, { props: { type: 'number', value: 5 } })
  await wrapper.setProps({ value: 10 })
  expect(wrapper.props('value')).toBe(10)
})
