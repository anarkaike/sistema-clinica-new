import { mount } from '@vue/test-utils'
import FieldToggle from '../FieldToggle.vue'

test('FieldToggle checkbox v-model', async () => {
  const wrapper = mount(FieldToggle, { props: { type: 'checkbox', value: false, label: 'L' } })
  await wrapper.setProps({ value: true })
  expect(wrapper.props('value')).toBe(true)
})

test('FieldToggle switch toggles when label is clicked', async () => {
  const wrapper = mount(FieldToggle, {
    props: { type: 'switch', value: false, label: 'Só em pacote', labelPosition: 'right' },
  })

  await wrapper.find('label').trigger('click')

  const emits = wrapper.emitted('update:value')
  expect(emits).toBeTruthy()
  expect(emits?.[0]).toEqual([true])
})
