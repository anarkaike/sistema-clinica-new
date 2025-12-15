import { describe, it, expect, beforeEach } from 'vitest'
import { mount } from '@vue/test-utils'
import IndexPage from '../Settings.vue'
import { i18n } from '../../../../i18n'

describe('Settings Index gradient save', () => {
  beforeEach(() => {
    try { localStorage.removeItem('settings:gradients') } catch {}
  })

  it('salva brand e bgLogin gradientes preservando estrutura', async () => {
    const wrapper = mount(IndexPage, {
      global: {
        plugins: [i18n],
        stubs: {
          AppShell: { template: '<div><slot name="header-actions" /><slot name="body-content" /></div>' },
          Card: { template: '<div><slot /></div>' },
          ColorField: { template: '<div />' },
          UploadBox: { template: '<div />' },
          ToggleSwitch: { template: '<div />' },
          TimeField: { template: '<div />' },
          Icon: { template: '<div />' },
          GradientPicker: { template: '<div />' },
          CreateUpdateButton: { template: '<button data-testid="save" @click="$emit(\'click\')">save</button>' }
        }
      }
    })

    const vm: any = wrapper.vm
    vm.brandGradient.gradient = [{ color: '#111111', position: 0 }, { color: '#222222', position: 100 }]
    vm.brandGradient.gradientAngle = 15
    vm.bgLoginGradient.gradient = [{ color: '#000000', position: 0 }, { color: '#333333', position: 100 }]
    vm.bgLoginGradient.gradientAngle = 0

    await wrapper.find('[data-testid="save"]').trigger('click')
    const raw = localStorage.getItem('settings:gradients') || ''
    expect(raw.length).toBeGreaterThan(0)
    const obj = JSON.parse(raw)
    expect(obj.brand.gradient[0].color).toBe('#111111')
    expect(obj.brand.gradient[1].position).toBe(100)
    expect(obj.brand.gradientAngle).toBe(15)
    expect(obj.bgLogin.gradient[1].color).toBe('#333333')
    expect(obj.bgLogin.gradientAngle).toBe(0)
  })
})
