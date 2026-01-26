import { ref, readonly, markRaw, computed } from 'vue'
import type { Component } from 'vue'

interface ModalButton {
  component: Component,
  props?: Record<string, any>
}

interface ModalStackItem {
  id: string
  component: Component
  props: Record<string, any>
  title: string
  subtitle: string
  variant: 'modal' | 'drawer'
  icon: string
  size: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'
  placement: 'top' | 'right' | 'bottom' | 'left'
  buttons: ModalButton[]
  headerActions: ModalButton[]
}

const modalStack = ref<ModalStackItem[]>([])
const currentModalId = ref<string | null>(null)

export function useStackedModal() {
  const generateId = () => `modal-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

  const openModal = <T extends Component>(options: {
    component: T,
    props?: any,
    title?: string,
    subtitle?: string,
    variant?: 'modal' | 'drawer',
    icon?: string,
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full',
    placement?: 'top' | 'right' | 'bottom' | 'left',
    buttons?: ModalButton[],
    headerActions?: ModalButton[]
  }) => {
    const modalId = generateId()

    const modalItem: ModalStackItem = {
      id: modalId,
      component: markRaw(options.component),
      props: options.props || {},
      title: options.title || '',
      subtitle: options.subtitle || '',
      variant: options.variant || 'modal',
      icon: options.icon || '',
      size: options.size || 'md',
      placement: options.placement || 'right',
      buttons: options.buttons || [],
      headerActions: options.headerActions || []
    }

    // Adicionar à pilha
    modalStack.value.push(modalItem)
    currentModalId.value = modalId

    return modalId
  }

  const closeModal = (modalId?: string) => {
    const idToClose = modalId || currentModalId.value

    if (!idToClose) return

    // Remover da pilha
    const index = modalStack.value.findIndex(item => item.id === idToClose)
    if (index > -1) {
      modalStack.value.splice(index, 1)
    }

    // Atualizar modal atual
    if (modalStack.value.length > 0) {
      currentModalId.value = modalStack.value[modalStack.value.length - 1].id
    } else {
      currentModalId.value = null
    }
  }

  const closeTopModal = () => {
    if (modalStack.value.length > 0) {
      const topModal = modalStack.value[modalStack.value.length - 1]
      closeModal(topModal.id)
    }
  }

  const closeAllModals = () => {
    modalStack.value = []
    currentModalId.value = null
  }

  const getCurrentModal = () => {
    if (!currentModalId.value) return null
    return modalStack.value.find(item => item.id === currentModalId.value) || null
  }

  const getModalStack = () => readonly(modalStack)
  const getStackCount = () => modalStack.value.length

  return {
    // Estado atual (readonly)
    currentModal: computed(() => {
      return modalStack.value.length ? modalStack.value[modalStack.value.length - 1] : null
    }),
    modalStack: getModalStack(),
    stackCount: computed(() => getStackCount()),

    // Métodos
    openModal,
    closeModal,
    closeTopModal,
    closeAllModals,
    getCurrentModal
  }
}
