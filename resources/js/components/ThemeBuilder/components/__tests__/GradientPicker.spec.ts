import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import GradientPicker from '../GradientPicker.vue'
import { Modal } from 'ant-design-vue'

describe('GradientPicker', () => {
  it('atualiza cor e posição dos pontos e o ângulo', async () => {
    const gradient = { gradient: [ { color: '#111111', position: 0 }, { color: '#222222', position: 50 }, { color: '#333333', position: 100 } ], gradientAngle: 0 }
    const wrapper = mount(GradientPicker, {
      props: { gradient },
      global: { stubs: { 'a-slider': { template: '<div />' } } }
    })
    await nextTick()
    const colorInput = wrapper.find('[data-testid="gp-inline-color"]')
    await colorInput.setValue('#abcdef')
    // seleciona ponto 1 para o colorpicker refletir nele
    const labels = wrapper.findAll('[data-testid^="gp-stop-"]')
    await labels[1].trigger('click')
    await colorInput.setValue('#abcdef')
    expect(gradient.gradient[1].color).toBe('#abcdef')
    // simulate position change via computed setter
    const vm: any = wrapper.vm
    vm.gradientRef.gradient[1].position = 60
    await nextTick()
    expect(gradient.gradient[1].position).toBe(60)
  })

  it('adiciona ponto ao clicar no slider após confirmação', async () => {
    const gradient = { gradient: [ { color: '#111111', position: 0 }, { color: '#222222', position: 100 } ], gradientAngle: 0 }
    const wrapper = mount(GradientPicker, {
      attachTo: document.body,
      props: { gradient },
    })
    await nextTick()
    const vm: any = wrapper.vm
    const host: any = vm.sliderEl.$el || vm.sliderEl
    host.getBoundingClientRect = () => ({ left: 0, width: 200 } as any)
    const spy = vi.spyOn(Modal, 'confirm').mockImplementation((opts: any) => { opts?.onOk?.() })
    host.dispatchEvent(new PointerEvent('pointerdown', { clientX: 120 }))
    await nextTick()
    expect(gradient.gradient.length).toBe(3)
    spy.mockRestore()
  })

  it('abre colorpicker após adicionar ponto com confirmação', async () => {
    const gradient = { gradient: [ { color: '#111111', position: 0 }, { color: '#222222', position: 100 } ], gradientAngle: 0 }
    const wrapper = mount(GradientPicker, {
      attachTo: document.body,
      props: { gradient },
    })
    await nextTick()
    const vm: any = wrapper.vm
    const host: any = vm.sliderEl.$el || vm.sliderEl
    host.getBoundingClientRect = () => ({ left: 0, width: 200 } as any)
    const inline = wrapper.find('[data-testid="gp-inline-color"]').element as HTMLInputElement
    const spy = vi.spyOn(inline, 'click')
    const spyConfirm = vi.spyOn(Modal, 'confirm').mockImplementation((opts: any) => { opts?.onOk?.() })
    host.dispatchEvent(new PointerEvent('pointerdown', { clientX: 120 }))
    await new Promise(r => setTimeout(r, 250))
    expect(spyConfirm).toHaveBeenCalled()
    expect(spy).toHaveBeenCalled()
    spyConfirm.mockRestore()
    spy.mockRestore()
  })

  it('abre colorpicker ao clicar na label do ponto', async () => {
    const gradient = { gradient: [ { color: '#111111', position: 0 }, { color: '#222222', position: 50 }, { color: '#333333', position: 100 } ], gradientAngle: 0 }
    const wrapper = mount(GradientPicker, { props: { gradient } })
    await nextTick()
    const inputEl = wrapper.find('[data-testid="gp-inline-color"]').element as HTMLInputElement
    const spy = vi.spyOn(inputEl, 'click')
    const labels = wrapper.findAll('[data-testid^="gp-stop-"]')
    await labels[1].trigger('click')
    await new Promise(r => setTimeout(r, 250))
    expect(spy).toHaveBeenCalled()
    spy.mockRestore()
  })

  it('posiciona colorpicker inline abaixo do ponto selecionado e abre ao clicar', async () => {
    const gradient = { gradient: [ { color: '#111111', position: 0 }, { color: '#222222', position: 50 }, { color: '#333333', position: 100 } ], gradientAngle: 0 }
    const wrapper = mount(GradientPicker, { attachTo: document.body, props: { gradient } })
    await nextTick()
    const vm: any = wrapper.vm
    const host: any = vm.sliderEl.$el || vm.sliderEl
    host.getBoundingClientRect = () => ({ left: 0, top: 0, width: 200, height: 20 } as any)
    const labels = wrapper.findAll('[data-testid^="gp-stop-"]')
    await labels[1].trigger('click')
    await nextTick()
    const vmAny: any = wrapper.vm
    vmAny.updateInlinePickerPosition()
    const inlineWrapper = wrapper.find('[data-testid="gp-inline-color"]')
    const inline = inlineWrapper.element as HTMLInputElement
    expect(vmAny.inlinePickerPos.left).toBe(100)
    expect(inline.style.opacity).toBe('0')
    const spy = vi.spyOn(inline, 'click')
    await labels[1].trigger('click')
    await new Promise(r => setTimeout(r, 250))
    expect(spy).toHaveBeenCalled()
    spy.mockRestore()
  })

  it('renderiza modo popover com preview quadrado e abre conteúdo ao clicar', async () => {
    const gradient = { gradient: [ { color: '#111111', position: 0 }, { color: '#222222', position: 100 } ], gradientAngle: 45 }
    const wrapper = mount(GradientPicker, {
      attachTo: document.body,
      props: { gradient, asPopover: true },
      global: { stubs: { 'a-slider': { template: '<div />' }, 'a-popover': { template: '<div><slot /><slot name="content" /></div>' } } }
    })
    await nextTick()
    const preview = wrapper.find('[data-testid="gp-popover-preview"]')
    expect(preview.exists()).toBe(true)
    await preview.trigger('click')
    await nextTick()
    const labels = wrapper.findAll('[data-testid^="gp-stop-"]')
    expect(labels.length).toBeGreaterThan(0)
  })

  it('propaga class/style para o preview no modo popover e mostra label acima', async () => {
    const gradient = { gradient: [ { color: '#111111', position: 0 }, { color: '#222222', position: 100 } ], gradientAngle: 45 }
    const wrapper = mount(GradientPicker, {
      attachTo: document.body,
      props: { gradient, asPopover: true, label: 'Meu Label' },
      attrs: { class: 'my-preview', style: 'width: 120px; height: 24px' },
      global: { stubs: { 'a-slider': { template: '<div />' }, 'a-popover': { template: '<div><slot /><slot name="content" /></div>' } } }
    })
    await nextTick()
    const label = wrapper.find('[data-testid="gp-label"]')
    expect(label.text()).toContain('Meu Label')
    const preview = wrapper.find('[data-testid="gp-popover-preview"]').element as HTMLElement
    expect(preview.classList.contains('my-preview')).toBe(true)
    expect((preview.style.width || '')).toBe('120px')
    expect((preview.style.height || '')).toBe('24px')
  })

  it('propaga class/style para o container no modo expandido e usa label customizado', async () => {
    const gradient = { gradient: [ { color: '#111111', position: 0 }, { color: '#222222', position: 100 } ], gradientAngle: 0 }
    const wrapper = mount(GradientPicker, {
      attachTo: document.body,
      props: { gradient, label: 'Label Expandido' },
      attrs: { class: 'w-custom', style: 'width: 500px' },
      global: { stubs: { 'a-slider': { template: '<div />' } } }
    })
    await nextTick()
    const container = wrapper.find('[data-testid="gp-container"]').element as HTMLElement
    expect(container.classList.contains('w-custom')).toBe(true)
    expect((container.style.width || '')).toBe('500px')
    const label = wrapper.find('[data-testid="gp-label"]')
    expect(label.text()).toContain('Label Expandido')
  })

  it('slider de ângulo fica 30% opaco sem foco e 100% com foco', async () => {
    const gradient = { gradient: [ { color: '#111111', position: 0 }, { color: '#222222', position: 50 }, { color: '#333333', position: 100 } ], gradientAngle: 0 }
    const wrapper = mount(GradientPicker, {
      attachTo: document.body,
      props: { gradient },
      global: { stubs: { 'a-slider': { template: '<div class="ant-slider" />' } } }
    })
    await nextTick()
    const wrap = wrapper.find('[data-testid="gp-angle-slider-wrapper"]').element as HTMLElement
    expect(wrap.style.opacity || '').toBe('0.3')
    wrap.dispatchEvent(new FocusEvent('focusin', { bubbles: true }))
    await nextTick()
    expect(wrap.style.opacity || '').toBe('1')
    wrap.dispatchEvent(new FocusEvent('focusout', { bubbles: true }))
    await nextTick()
    expect(wrap.style.opacity || '').toBe('0.3')
  })

  it('arrasta a borinha do knob para alterar o ângulo', async () => {
    const gradient = { gradient: [ { color: '#111111', position: 0 }, { color: '#222222', position: 50 }, { color: '#333333', position: 100 } ], gradientAngle: 0 }
    const wrapper = mount(GradientPicker, {
      attachTo: document.body,
      props: { gradient },
      global: { stubs: { 'a-slider': { template: '<div />' } } }
    })
    await nextTick()
    const knob = wrapper.find('[data-testid="gp-angle-knob"]').element as HTMLElement
    knob.getBoundingClientRect = () => ({ left: 0, top: 0, width: 18, height: 18 } as any)
    const dot = wrapper.find('[data-testid="gp-angle-dot"]').element as HTMLElement
    dot.dispatchEvent(new PointerEvent('pointerdown', { clientX: 9, clientY: 0, bubbles: true }))
    window.dispatchEvent(new PointerEvent('pointermove', { clientX: 18, clientY: 9 }))
    await nextTick()
    expect(gradient.gradientAngle).toBeGreaterThan(0)
    window.dispatchEvent(new PointerEvent('pointerup'))
  })
})
