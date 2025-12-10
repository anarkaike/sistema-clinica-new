import { mount } from '@vue/test-utils'
import { nextTick } from 'vue'
import { Modal } from 'ant-design-vue'
import Comp from '../ColorPalettePoints.vue'

describe('ColorPalettePoints', () => {
  it('sincroniza gradientPositions dinamicamente com gradient', async () => {
    const wrapper = mount(Comp, {
      global: {
        stubs: {
          'a-slider': { template: '<div />' }
        }
      }
    })

    const vm: any = wrapper.vm
    expect(vm.gradientPositions.length).toBe(vm.colorPoints.gradient.length)

    vm.gradientPositions = [10, 90]
    await nextTick()
    expect(vm.colorPoints.gradient[0].position).toBe(10)
    expect(vm.colorPoints.gradient[1].position).toBe(90)

    vm.colorPoints.gradient.push({ color: '', position: 30 })
    await nextTick()
    expect(vm.gradientPositions.length).toBe(4)
    expect(vm.gradientPositions[2]).toBe(100)
  })

  it('adiciona ponto ao clicar no slider após confirmação', async () => {
    const wrapper = mount(Comp, {
      global: {
        stubs: {
          'a-slider': { template: '<div class="slider-mock" />' }
        }
      }
    })

    const vm: any = wrapper.vm
    await nextTick()
    const host: any = vm.sliderEl.$el || vm.sliderEl

    host.getBoundingClientRect = () => ({ left: 0, width: 200, top: 0, height: 10, right: 200, bottom: 10 }) as any
    const spy = vi.spyOn(Modal, 'confirm').mockImplementation((opts: any) => { opts?.onOk?.() as any })
    host.dispatchEvent(new PointerEvent('pointerdown', { clientX: 60 }))
    await nextTick()

    const added = vm.colorPoints.gradient.find((g: any) => g.position === 30)
    expect(added).toBeTruthy()
    expect(vm.selectedGradientIndex).toBe(vm.colorPoints.gradient.findIndex((g: any) => g.position === 30))
    spy.mockRestore()
  })

  it('não move os dois primeiros pontos ao clicar no trilho', async () => {
    const wrapper = mount(Comp, {
      global: {
        stubs: {
          'a-slider': { template: '<div class="slider-mock" />' }
        }
      }
    })

    const vm: any = wrapper.vm
    await nextTick()
    const host: any = vm.sliderEl.$el || vm.sliderEl
    const before0 = vm.colorPoints.gradient[0].position
    const before1 = vm.colorPoints.gradient[1].position
    vi.spyOn(Modal, 'confirm').mockImplementation((opts: any) => { opts?.onOk?.() as any })
    host.getBoundingClientRect = () => ({ left: 0, width: 200 }) as any
    host.dispatchEvent(new PointerEvent('pointerdown', { clientX: 160 }))
    await nextTick()
    expect(vm.colorPoints.gradient[0].position).toBe(before0)
    expect(vm.colorPoints.gradient[1].position).toBe(before1)
  })

  it('não adiciona ponto quando cancelar confirmação', async () => {
    const wrapper = mount(Comp, {
      global: {
        stubs: {
          'a-slider': { template: '<div class="slider-mock" />' }
        }
      }
    })

    const vm: any = wrapper.vm
    await nextTick()
    const host: any = vm.sliderEl.$el || vm.sliderEl

    host.getBoundingClientRect = () => ({ left: 0, width: 200, top: 0, height: 10, right: 200, bottom: 10 }) as any
    const initialLen = vm.colorPoints.gradient.length
    const spy = vi.spyOn(Modal, 'confirm').mockImplementation((opts: any) => { opts?.onCancel?.() as any })
    host.dispatchEvent(new PointerEvent('pointerdown', { clientX: 60 }))
    await nextTick()

    expect(vm.colorPoints.gradient.length).toBe(initialLen)
    spy.mockRestore()
  })

  it('exclui ponto ao dar duplo clique na label após confirmação', async () => {
    const wrapper = mount(Comp, {
      global: {
        stubs: {
          'a-slider': { template: '<div class="slider-mock" />' }
        }
      }
    })

    const vm: any = wrapper.vm
    await nextTick()
    const labels = wrapper.findAll('[data-testid^="gradient-stop-"]')
    const initialLen = vm.colorPoints.gradient.length
    const posToDelete = vm.colorPoints.gradient[1].position
    const spy = vi.spyOn(Modal, 'confirm').mockImplementation((opts: any) => { opts?.onOk?.() as any })
    await labels[1].trigger('dblclick')
    await nextTick()
    expect(vm.colorPoints.gradient.length).toBe(initialLen - 1)
    expect(vm.colorPoints.gradient.find((g: any) => g.position === posToDelete)).toBeFalsy()
    spy.mockRestore()
  })

  it('não exclui ponto ao cancelar confirmação no duplo clique', async () => {
    const wrapper = mount(Comp, {
      global: {
        stubs: {
          'a-slider': { template: '<div class="slider-mock" />' }
        }
      }
    })

    const vm: any = wrapper.vm
    await nextTick()
    const labels = wrapper.findAll('[data-testid^="gradient-stop-"]')
    const initialLen = vm.colorPoints.gradient.length
    const spy = vi.spyOn(Modal, 'confirm').mockImplementation((opts: any) => { opts?.onCancel?.() as any })
    await labels[1].trigger('dblclick')
    await nextTick()
    expect(vm.colorPoints.gradient.length).toBe(initialLen)
    spy.mockRestore()
  })

  it('preenche preview com linear-gradient a partir de gradient', async () => {
    const wrapper = mount(Comp, {
      global: {
        stubs: {
          'a-slider': { template: '<div class="slider-mock" />' }
        }
      }
    })
    const vm: any = wrapper.vm
    vm.colorPoints.gradient = [
      { color: '#ff0000', position: 0 },
      { color: '#00ff00', position: 50 },
      { color: '#0000ff', position: 100 },
    ]
    await nextTick()
    const preview = wrapper.find('[data-testid="gradient-preview"]')
    const style = (preview.element as HTMLElement).style
    expect(style.backgroundImage).toContain('linear-gradient(0deg')
    expect(style.backgroundImage).toContain('rgb(255, 0, 0) 0%')
    expect(style.backgroundImage).toContain('rgb(0, 255, 0) 50%')
    expect(style.backgroundImage).toContain('rgb(0, 0, 255) 100%')
  })

  it('altera o ângulo do degradê e reflete no preview', async () => {
    const wrapper = mount(Comp, {
      global: {
        stubs: { 'a-slider': { template: '<div class="slider-mock" />' } }
      }
    })
    const vm: any = wrapper.vm
    vm.colorPoints.gradient = [
      { color: '#ff0000', position: 0 },
      { color: '#000000', position: 100 },
    ]
    await nextTick()
    vm.gradientAngle = 45
    await nextTick()
    const preview = wrapper.find('[data-testid="gradient-preview"]')
    const style = (preview.element as HTMLElement).style
    expect(style.backgroundImage).toContain('linear-gradient(45deg')
  })

  it('arrasta a borinha do knob para alterar o ângulo', async () => {
    const wrapper = mount(Comp, {
      attachTo: document.body,
      global: { stubs: { 'a-slider': { template: '<div />' } } }
    })
    const vm: any = wrapper.vm
    await nextTick()
    const knob = wrapper.find('[data-testid="angle-knob"]').element as HTMLElement
    knob.getBoundingClientRect = () => ({ left: 0, top: 0, width: 40, height: 40, right: 40, bottom: 40 } as any)
    const dot = wrapper.find('[data-testid="angle-dot"]').element as HTMLElement
    dot.dispatchEvent(new PointerEvent('pointerdown', { clientX: 20, clientY: 0, bubbles: true }))
    window.dispatchEvent(new PointerEvent('pointermove', { clientX: 40, clientY: 20 }))
    await nextTick()
    expect(vm.gradientAngle).toBeGreaterThan(0)
    window.dispatchEvent(new PointerEvent('pointerup'))
  })

  it('deixa o slider de ângulo com 30% opaco sem foco e 100% com foco', async () => {
    const wrapper = mount(Comp, {
      attachTo: document.body,
      global: { stubs: { 'a-slider': { template: '<div class="ant-slider" />' } } }
    })
    await nextTick()
    const wrap = wrapper.find('[data-testid="angle-slider-wrapper"]').element as HTMLElement
    expect(wrap.style.opacity || '').toBe('0.3')
    wrap.dispatchEvent(new FocusEvent('focusin', { bubbles: true }))
    await nextTick()
    expect(wrap.style.opacity || '').toBe('1')
    wrap.dispatchEvent(new FocusEvent('focusout', { bubbles: true }))
    await nextTick()
    expect(wrap.style.opacity || '').toBe('0.3')
  })

  it('altera cor do ponto selecionado ao usar input de cor', async () => {
    const wrapper = mount(Comp, {
      global: {
        stubs: { 'a-slider': { template: '<div class="slider-mock" />' } }
      }
    })
    const vm: any = wrapper.vm
    vm.colorPoints.gradient = [
      { color: '#111111', position: 0 },
      { color: '#222222', position: 50 },
      { color: '#333333', position: 100 },
    ]
    await nextTick()
    const input = wrapper.find('[data-testid="gradient-color-input"]')
    const labels = wrapper.findAll('[data-testid^="gradient-stop-"]')

    await labels[1].trigger('click')
    await input.setValue('#abcdef')
    expect(vm.colorPoints.gradient[1].color).toBe('#abcdef')

    await labels[2].trigger('click')
    await input.setValue('#123456')
    expect(vm.colorPoints.gradient[2].color).toBe('#123456')

    await labels[0].trigger('click')
    await input.setValue('#654321')
    expect(vm.colorPoints.gradient[0].color).toBe('#654321')
  })

  it('abre o colorpicker ao clicar na label do ponto', async () => {
    const wrapper = mount(Comp, {
      global: {
        stubs: { 'a-slider': { template: '<div class="slider-mock" />' } }
      }
    })
    await nextTick()
    const inputEl = wrapper.find('[data-testid="gradient-color-input"]').element as HTMLInputElement
    const spy = vi.spyOn(inputEl, 'click')
    const labels = wrapper.findAll('[data-testid^="gradient-stop-"]')
    await labels[1].trigger('click')
    await nextTick()
    expect(spy).toHaveBeenCalled()
    spy.mockRestore()
  })

  it('abre o colorpicker ao clicar no handle do slider (click sem arrastar)', async () => {
    const wrapper = mount(Comp, {
      attachTo: document.body,
      global: { stubs: { 'a-slider': { template: '<div class="slider-mock" />' } } }
    })
    const vm: any = wrapper.vm
    await nextTick()
    const host: any = vm.sliderEl.$el || vm.sliderEl
    host.innerHTML = '<div class="ant-slider-handle"></div><div class="ant-slider-handle"></div>'
    const inputEl = wrapper.find('[data-testid="gradient-color-input"]').element as HTMLInputElement
    const spy = vi.spyOn(inputEl, 'click')
    const handle = host.querySelectorAll('.ant-slider-handle')[0]
    handle.dispatchEvent(new PointerEvent('pointerdown', { clientX: 10, clientY: 10, bubbles: true }))
    window.dispatchEvent(new PointerEvent('pointerup', { clientX: 11, clientY: 11 }))
    await nextTick()
    expect(spy).toHaveBeenCalled()
    spy.mockRestore()
  })

  it('abre colorpicker após criar novo ponto via confirmação', async () => {
    const wrapper = mount(Comp, {
      attachTo: document.body,
      global: { stubs: { 'a-slider': { template: '<div class="slider-mock" />' } } }
    })
    const vm: any = wrapper.vm
    await nextTick()
    const host: any = vm.sliderEl.$el || vm.sliderEl
    host.getBoundingClientRect = () => ({ left: 0, width: 200 } as any)
    const inputEl = wrapper.find('[data-testid="gradient-color-input"]').element as HTMLInputElement
    const spy = vi.spyOn(inputEl, 'click')
    const spyConfirm = vi.spyOn((await import('ant-design-vue')).Modal, 'confirm').mockImplementation((opts: any) => { opts?.onOk?.() })
    host.dispatchEvent(new PointerEvent('pointerdown', { clientX: 120 }))
    await nextTick()
    expect(spyConfirm).toHaveBeenCalled()
    expect(spy).toHaveBeenCalled()
    spyConfirm.mockRestore()
    spy.mockRestore()
  })

  it('destaca ponto selecionado com contorno colorido e borda arredondada', async () => {
    const wrapper = mount(Comp, {
      global: {
        stubs: { 'a-slider': { template: '<div class="slider-mock" />' } }
      }
    })
    const vm: any = wrapper.vm
    vm.colorPoints.gradient = [
      { color: '#111111', position: 0 },
      { color: '#abcdef', position: 50 },
      { color: '#333333', position: 100 },
    ]
    await nextTick()
    const labels = wrapper.findAll('[data-testid^="gradient-stop-"]')
    await labels[1].trigger('click')
    const el = labels[1].element as HTMLElement
    expect(el.style.borderWidth).toBe('2px')
    expect(el.style.borderRadius).toBe('6px')
  })

  it('label selecionado usa fundo com a cor do ponto (não branco)', async () => {
    const wrapper = mount(Comp, {
      global: {
        stubs: { 'a-slider': { template: '<div class="slider-mock" />' } }
      }
    })
    const vm: any = wrapper.vm
    vm.colorPoints.gradient = [
      { color: '#ff0000', position: 0 },
      { color: '#00ff00', position: 50 },
      { color: '#0000ff', position: 100 },
    ]
    await nextTick()
    const labels = wrapper.findAll('[data-testid^="gradient-stop-"]')
    await labels[1].trigger('click')
    const el = labels[1].element as HTMLElement
    expect(el.style.backgroundColor).not.toBe('rgba(255, 255, 255, 0.85)')
    expect(el.style.backgroundColor).toContain('rgba(')
  })

  it('gera CSS de hover para cada label mantendo a cor do ponto', async () => {
    const wrapper = mount(Comp, {
      attachTo: document.body,
      global: { stubs: { 'a-slider': { template: '<div class="slider-mock" />' } } }
    })
    const vm: any = wrapper.vm
    await nextTick()
    const host: any = vm.sliderEl.$el || vm.sliderEl
    const id = host.getAttribute('data-slider-id')
    const styleEl = document.head.querySelector(`style[data-stop-hover-css-id="${id}"]`) as HTMLStyleElement | null
    expect(styleEl).toBeTruthy()
    expect((styleEl?.textContent || '')).toContain('gradient-stop[data-stop-idx')
  })

  it('colore os handles do slider (pseudo-elemento ::after) com as cores dos dois primeiros pontos', async () => {
    const wrapper = mount(Comp, {
      attachTo: document.body,
      global: {
        stubs: { 'a-slider': { template: '<div class="slider-mock" />' } }
      }
    })
    const vm: any = wrapper.vm
    await nextTick()
    const host: any = vm.sliderEl.$el || vm.sliderEl
    host.innerHTML = '<div class="ant-slider-handle"></div><div class="ant-slider-handle"></div>'
    vm.colorPoints.gradient = [
      { color: '#ff0000', position: 0 },
      { color: '#00ff00', position: 50 },
      { color: '#0000ff', position: 100 },
    ]
    await nextTick()
    vm.applyHandleColors()
    await nextTick()
    const id = host.getAttribute('data-slider-id')
    const styleEl = document.head.querySelector(`style[data-slider-css-id="${id}"]`) as HTMLStyleElement | null
    expect(styleEl?.textContent || '').toContain('[data-handle-belongs')
    expect(styleEl?.textContent || '').toContain('#ff0000')
    expect(styleEl?.textContent || '').toContain('#00ff00')
  })

  it('exclui ponto selecionado ao clicar no ícone de lixeira com confirmação', async () => {
    const wrapper = mount(Comp, {
      global: {
        stubs: { 'a-slider': { template: '<div class="slider-mock" />' } }
      }
    })
    const vm: any = wrapper.vm
    vm.colorPoints.gradient = [
      { color: '#111111', position: 0 },
      { color: '#222222', position: 50 },
      { color: '#333333', position: 100 },
    ]
    await nextTick()
    const labels = wrapper.findAll('[data-testid^="gradient-stop-"]')
    await labels[1].trigger('click')
    const initialLen = vm.colorPoints.gradient.length
    const toDeletePos = vm.colorPoints.gradient[1].position
    const spy = vi.spyOn(Modal, 'confirm').mockImplementation((opts: any) => { opts?.onOk?.() as any })
    await wrapper.find('[data-testid="gradient-delete-button"]').trigger('click')
    await nextTick()
    expect(vm.colorPoints.gradient.length).toBe(initialLen - 1)
    expect(vm.colorPoints.gradient.find((g: any) => g.position === toDeletePos)).toBeFalsy()
    spy.mockRestore()
  })

  it('não exclui ponto selecionado ao cancelar confirmação no ícone de lixeira', async () => {
    const wrapper = mount(Comp, {
      global: {
        stubs: { 'a-slider': { template: '<div class="slider-mock" />' } }
      }
    })
    const vm: any = wrapper.vm
    await nextTick()
    const labels = wrapper.findAll('[data-testid^="gradient-stop-"]')
    await labels[2].trigger('click')
    const initialLen = vm.colorPoints.gradient.length
    const spy = vi.spyOn(Modal, 'confirm').mockImplementation((opts: any) => { opts?.onCancel?.() as any })
    await wrapper.find('[data-testid="gradient-delete-button"]').trigger('click')
    await nextTick()
    expect(vm.colorPoints.gradient.length).toBe(initialLen)
    spy.mockRestore()
  })
})
