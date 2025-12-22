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

      // Validação rigorosa: só considera como não visto se realmente houver versões não vistas
      const hasUnviewedVersions = data?.has_unviewed === true && 
                                  data?.unviewed_count > 0 && 
                                  Array.isArray(data?.unviewed_versions) && 
                                  data.unviewed_versions.length > 0

      if (hasUnviewedVersions) {
        hasUnviewed.value = true
        unviewedCount.value = data.unviewed_count || 0
        console.log('[Changelog] Versões não vistas detectadas:', {
          count: unviewedCount.value,
          versions: data.unviewed_versions.map((v: any) => v.version)
        })
      } else {
        hasUnviewed.value = false
        unviewedCount.value = 0
        console.log('[Changelog] Nenhuma versão não vista. Modal não será aberto automaticamente.')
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

    // Só abre automaticamente se houver versões não vistas
    // Se a URL tiver ?changelog=open mas não houver versões não vistas, não abre
    const hasUnviewedVersions = hasUnviewed.value && unviewedCount.value > 0

    if (hasUnviewedVersions) {
      // Pequeno delay para não abrir imediatamente ao carregar a página
      setTimeout(() => {
        openChangelogModal()
      }, 1000)
    } else if (shouldOpenFromUrl) {
      // Se a URL pedir para abrir mas não houver versões não vistas,
      // remove o parâmetro da URL para evitar abrir novamente
      try {
        const url = new URL(window.location.href)
        url.searchParams.delete('changelog')
        window.history.replaceState({}, '', url.toString())
      } catch (err) {
        console.error('Erro ao limpar parâmetro changelog da URL:', err)
      }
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

