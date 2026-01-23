import { ref, shallowRef, readonly, markRaw, nextTick } from 'vue'
import type { Component } from 'vue'
import { useEditingEntity, type EditableEntity } from './useEditingEntity'

interface ModalButton {
  component: Component,
  props?: Record<string, any>
}

const { setEditingEntity, clearEditingEntity } = useEditingEntity()

const isModalOpen = ref(false)
const modalComponent = shallowRef<Component | null>(null)
const modalProps = ref<Record<string, any>>({})
const modalTitle = ref('')
const modalSubtitle = ref('')
const modalVariant = ref<'modal' | 'drawer'>('modal')
const modalIcon = ref('')
const modalSize = ref<'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full'>('md')
const modalPlacement = ref<'top' | 'right' | 'bottom' | 'left'>('right')
const modalButtons = ref<ModalButton[]>([])
const modalHeaderActions = ref<ModalButton[]>([])

export function useModal() {
  const openModal = <T extends Component>(options: {
    component: T,
    props?: any,
    title?: string,
    subtitle?: string,
    variant?: 'modal' | 'drawer',
    icon?: string,
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full',
    placement?: 'top' | 'right' | 'bottom' | 'left',
    entity?: EditableEntity | null,
    buttons?: ModalButton[],
    headerActions?: ModalButton[]
  }) => {
    // Define a entidade ANTES de configurar o modal para garantir que o formulário receba os dados
    setEditingEntity(options.entity || null)
    
    // Aguarda o próximo tick para garantir que a entidade foi definida antes de abrir o modal
    nextTick(() => {
      modalComponent.value = markRaw(options.component)
      modalProps.value = options.props || {}
      modalTitle.value = options.title || ''
      modalSubtitle.value = options.subtitle || ''
      modalVariant.value = options.variant || 'modal'
      modalIcon.value = options.icon || ''
      modalSize.value = options.size || 'md'
      modalPlacement.value = options.placement || 'right'
      modalButtons.value = options.buttons || []
      modalHeaderActions.value = options.headerActions || []
      isModalOpen.value = true
    })
  }

  const closeModal = () => {
    isModalOpen.value = false
    clearEditingEntity()
    // É uma boa prática resetar o estado após o modal ser fechado
    // para evitar que dados antigos apareçam rapidamente na próxima vez que for aberto.
    setTimeout(() => {
      modalComponent.value = null
      modalProps.value = {}
      modalTitle.value = ''
      modalSubtitle.value = ''
      modalButtons.value = []
      modalHeaderActions.value = []
    }, 300) // Atraso para permitir a animação de fechamento
  }

  return {
    isModalOpen, // Removido o 'readonly' para permitir que o v-model funcione
    modalComponent: readonly(modalComponent),
    modalProps: readonly(modalProps),
    modalTitle: readonly(modalTitle),
    modalSubtitle: readonly(modalSubtitle),
    modalVariant: readonly(modalVariant),
    modalIcon: readonly(modalIcon),
    modalSize: readonly(modalSize),
    modalPlacement: readonly(modalPlacement),
    modalButtons: readonly(modalButtons),
    modalHeaderActions: readonly(modalHeaderActions),
    openModal,
    closeModal,
    setModalTitle: (title: string) => { modalTitle.value = title },
    setModalSubtitle: (subtitle: string) => { modalSubtitle.value = subtitle },
  }
}
