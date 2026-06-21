import { createVNode, render, h, ref, getCurrentInstance } from 'vue'
import type { AppContext, Component, VNode } from 'vue'
import AppModal from '@components/ui/AppModal.vue'

interface ModalOptions {
  component: Component
  componentProps?: Record<string, any>
  modalProps?: Record<string, any>
  slots?: {
    footer?: (args: { close: () => void; ok: (payload?: any) => void }) => VNode[] | VNode
    actions?: (args: { close: () => void; ok: (payload?: any) => void }) => VNode[] | VNode
  }
  appContext?: AppContext | null
}

interface ModalResult {
  action: 'ok' | 'cancel'
  data?: any
}

export function openModal({ component, componentProps = {}, modalProps = {}, slots = {}, appContext = null }: ModalOptions): Promise<ModalResult> {
  return new Promise((resolve) => {
    const container = document.createElement('div')
    document.body.appendChild(container)
    const open = ref(true)
    const instance = getCurrentInstance()
    function cleanup(){ try { render(null, container) } catch {}; try { container.remove() } catch {} }
    function handleCancel(){ cleanup(); resolve({ action: 'cancel' }) }
    function handleOk(payload){ cleanup(); resolve({ action: 'ok', data: payload }) }
    const vnode = createVNode(AppModal, {
      ...modalProps,
      open: open.value,
      onCancel: handleCancel,
      onOk: handleOk,
      'onUpdate:open': v => { open.value = v }
    }, {
      default: () => h(component, componentProps),
      footer: slots.footer ? (() => slots.footer?.({ close: handleCancel, ok: handleOk })) : undefined,
      actions: slots.actions ? (() => slots.actions?.({ close: handleCancel, ok: handleOk })) : undefined,
    })
    const ctx = appContext || (instance && instance.appContext) || null
    if (ctx) vnode.appContext = ctx
    render(vnode, container)
  })
}

export function openDrawer(opts: ModalOptions): Promise<ModalResult> {
  const { modalProps = {}, ...rest } = opts
  return openModal({ ...rest, modalProps: { ...modalProps, variant: 'drawer' } })
}
