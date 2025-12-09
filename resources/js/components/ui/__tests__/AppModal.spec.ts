import { describe, it, expect } from 'vitest'
import { mount } from '@vue/test-utils'
import Antd from 'ant-design-vue'
import AppModal from '../AppModal.vue'

describe('AppModal', () => {
  it('aceita props de título, subtítulo e ícone', () => {
    const w = mount(AppModal, { props: { open: true, title: 'Título', subtitle: 'Sub', icon: 'Info' }, global: { plugins: [Antd] } })
    expect(w.vm.title).toBe('Título')
    expect(w.vm.subtitle).toBe('Sub')
  })

  it('emite cancel e fecha via onCancel', async () => {
    const w = mount(AppModal, { props: { open: true, title: 'T' }, global: { plugins: [Antd] } })
    await w.vm.onCancel()
    expect(w.emitted('cancel')).toBeTruthy()
    const upd = w.emitted('update:open')
    expect(upd && upd[0][0]).toBe(false)
  })

  it('variant drawer respeita placement top e calcula height', () => {
    const w = mount(AppModal, { props: { open: true, variant: 'drawer', placement: 'top', size: 'md' }, global: { plugins: [Antd] } })
    expect(w.vm.isDrawer).toBe(true)
    expect(w.vm.drawerHeight).toBe(420)
  })
})
