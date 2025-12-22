import { ref, onMounted } from 'vue'
import { useModal } from './useModal'
import ChangelogModal from '@/components/ChangelogModal.vue'
import { getJSON, postJSON } from '@/services/http'

interface ChangelogVersion {
  version: string
  type: string
  name: string
  description: string
  image?: string
  images?: string[]
  date: string
  modules?: string[]
  screens?: string[]
}

const unviewedCount = ref(0)
const hasUnviewed = ref(false)
const loading = ref(false)

export function useChangelog() {
  const { openModal, closeModal } = useModal()

  const checkChangelog = async () => {
    loading.value = true

    try {
      const response = await getJSON('/v1/changelog')
      
      // A API retorna { success: true, data: { ... } }
      const data = response?.data || response

      if (data && data.has_unviewed) {
        hasUnviewed.value = true
        unviewedCount.value = data.unviewed_count || 0
      } else {
        hasUnviewed.value = false
        unviewedCount.value = 0
      }
    } catch (err) {
      console.error('Erro ao verificar changelog:', err)
      hasUnviewed.value = false
      unviewedCount.value = 0
    } finally {
      loading.value = false
    }
  }

  const openChangelogModal = async () => {
    // Atualiza URL para indicar que o modal está aberto
    try {
      const url = new URL(window.location.href)
      url.searchParams.set('changelog', 'open')
      window.history.replaceState({}, '', url.toString())
    } catch (err) {
      console.error('Erro ao atualizar URL:', err)
    }

    openModal({
      component: ChangelogModal,
      title: 'Changelog',
      subtitle: 'Novidades e melhorias do sistema',
      icon: 'Sparkles',
      size: 'xl',
      variant: 'modal',
    })
  }

  const checkUrlForChangelog = (): boolean => {
    try {
      const url = new URL(window.location.href)
      return url.searchParams.get('changelog') === 'open'
    } catch {
      return false
    }
  }

  const checkAndOpenIfNeeded = async () => {
    await checkChangelog()

    // Verifica se o modal deve ser aberto pela URL
    const shouldOpenFromUrl = checkUrlForChangelog()

    if (shouldOpenFromUrl || (hasUnviewed.value && unviewedCount.value > 0)) {
      // Pequeno delay para não abrir imediatamente ao carregar a página
      setTimeout(() => {
        openChangelogModal()
      }, shouldOpenFromUrl ? 100 : 1000)
    }
  }

  return {
    changelogUnviewedCount: unviewedCount,
    changelogHasUnviewed: hasUnviewed,
    changelogLoading: loading,
    checkChangelog,
    openChangelogModal,
    checkAndOpenIfNeeded,
    checkUrlForChangelog,
  }
}

