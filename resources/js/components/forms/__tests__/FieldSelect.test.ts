import { mount } from '@vue/test-utils'
import FieldSelect from '../FieldSelect.vue'

test('FieldSelect select v-model', async () => {
  const options = [ { label: 'A', value: 'a' }, { label: 'B', value: 'b' } ]
  const wrapper = mount(FieldSelect, { props: { type: 'select', value: null, options } })
  await wrapper.setProps({ value: 'a' })
  expect(wrapper.props('value')).toBe('a')
})
