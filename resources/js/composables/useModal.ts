import { ref, shallowRef, readonly, markRaw } from 'vue'
import type { Component } from 'vue'
import { useEditingEntity, type EditableEntity } from './useEditingEntity'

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

export function useModal() {
  const openModal = <T extends Component>(options: {
    component: T,
    props?: any,
    title?: string,
    subtitle?: string,
    variant?: 'modal' | 'drawer',
    icon?: string,
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full',
    placement?: 'top' | 'right' | 'bottom' | 'left'
    entity?: EditableEntity | null,
  }) => {
    modalComponent.value = markRaw(options.component)
    modalProps.value = options.props || {}
    modalTitle.value = options.title || ''
    modalSubtitle.value = options.subtitle || ''
    modalVariant.value = options.variant || 'modal'
    modalIcon.value = options.icon || ''
    modalSize.value = options.size || 'md'
    modalPlacement.value = options.placement || 'right'
    setEditingEntity(options.entity || null)
    isModalOpen.value = true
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
    openModal,
    closeModal,
  }
}
