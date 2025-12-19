import { ref } from 'vue'
import { Service } from '../domain/model'

export function useServiceFormModal() {
  const isModalOpen = ref(false)
  const editingService = ref<Service | null>(null)

  const openModal = (service: Service | null = null) => {
    editingService.value = service
    isModalOpen.value = true
  }

  const closeModal = () => {
    isModalOpen.value = false
    editingService.value = null
  }

  return {
    isModalOpen,
    editingService,
    openModal,
    closeModal
  }
}
