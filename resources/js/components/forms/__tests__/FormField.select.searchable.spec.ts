import { mount } from '@vue/test-utils'
import FormField from '../FormField.vue'
import FieldInput from '../FieldInput.vue'

test('FormField passes searchable=false to FieldInput for select', async () => {
  const wrapper = mount(FormField, {
    props: { id: 'mv', name: 'mv', label: 'Mercado', theme: 'dark', type: 'select', value: null, options: [{ label: 'A', value: 1 }], searchable: false }
  })
  const input = wrapper.findComponent(FieldInput)
  expect(input.exists()).toBe(true)
  expect(input.props('searchable')).toBe(false)
})

