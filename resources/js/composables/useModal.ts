import { ref, shallowRef, readonly } from 'vue'
import type { Component } from 'vue'

const isModalOpen = ref(false)
const modalComponent = shallowRef<Component | null>(null)
const modalProps = ref<Record<string, any>>({})
const modalTitle = ref('')
const modalSubtitle = ref('')

export function useModal() {
  const openModal = <T extends Component>(options: {
    component: T,
    props?: any,
    title?: string,
    subtitle?: string,
  }) => {
    modalComponent.value = options.component
    modalProps.value = options.props || {}
    modalTitle.value = options.title || ''
    modalSubtitle.value = options.subtitle || ''
    isModalOpen.value = true
  }

  const closeModal = () => {
    isModalOpen.value = false
    setTimeout(() => {
      modalComponent.value = null
      modalProps.value = {}
      modalTitle.value = ''
      modalSubtitle.value = ''
    }, 200) // Delay for closing animation
  }

  return {
    isModalOpen: readonly(isModalOpen),
    modalComponent: readonly(modalComponent),
    modalProps: readonly(modalProps),
    modalTitle: readonly(modalTitle),
    modalSubtitle: readonly(modalSubtitle),
    openModal,
    closeModal,
  }
}
