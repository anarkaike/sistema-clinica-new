import { ref, onMounted } from 'vue'
import { useModal } from './useModal'
import ChangelogModal from '@/components/ChangelogModal.vue'
import { logger } from '@/utils/logger'
import {
  loadChangelog,
  getCachedChangelog,
  computeChangelogSignature,
  getLastViewedSignature,
  setLastViewedSignature,
} from '@services/changelogCache'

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
let isChecking = false
let lastCheckTime = 0
let modalClosedTime = 0
const CHECK_COOLDOWN = 2000 // 2 segundos entre verificações
const MODAL_CLOSE_COOLDOWN = 5000 // 5 segundos após fechar o modal, não reabre automaticamente

export function useChangelog() {
  const { openModal, closeModal } = useModal()

  const checkChangelog = async (options: { force?: boolean } = {}) => {
    // Evita múltiplas verificações simultâneas
    if (isChecking) {
      logger.log('[Changelog] Verificação já em andamento, ignorando...')
      return
    }

    // Cooldown para evitar verificações muito frequentes
    const now = Date.now()
    if (now - lastCheckTime < CHECK_COOLDOWN) {
      logger.log('[Changelog] Cooldown ativo, ignorando verificação...')
      return
    }

    isChecking = true
    lastCheckTime = now
    loading.value = true

    try {
      let data = getCachedChangelog()
      if (!data || options.force) {
        data = await loadChangelog({ force: options.force })
      }

      // Validação rigorosa: só considera como não visto se realmente houver versões não vistas
      const hasUnviewedVersions = data?.has_unviewed === true &&
        data?.unviewed_count > 0 &&
        Array.isArray(data?.unviewed_versions) &&
        data.unviewed_versions.length > 0

      if (hasUnviewedVersions) {
        const signature = computeChangelogSignature(data)
        const lastViewedSignature = getLastViewedSignature()
        if (!signature || signature === lastViewedSignature) {
          hasUnviewed.value = false
          unviewedCount.value = 0
          logger.log('[Changelog] Versões já vistas anteriormente. Modal não será aberto.')
        } else {
          hasUnviewed.value = true
          unviewedCount.value = data?.unviewed_count || 0
          logger.log('[Changelog] Versões não vistas detectadas:', {
            count: unviewedCount.value,
            versions: data?.unviewed_versions.map((v: any) => v.version)
          })
        }
      } else {
        hasUnviewed.value = false
        unviewedCount.value = 0
        logger.log('[Changelog] Nenhuma versão não vista. Modal não será aberto automaticamente.')
      }
    } catch (err) {
      logger.error('Erro ao verificar changelog:', err)
      hasUnviewed.value = false
      unviewedCount.value = 0
    } finally {
      loading.value = false
      isChecking = false
    }
  }

  const openChangelogModal = async () => {
    // Verifica se o modal foi fechado recentemente
    const now = Date.now()
    if (now - modalClosedTime < MODAL_CLOSE_COOLDOWN) {
      logger.log('[Changelog] Modal foi fechado recentemente, não reabrindo automaticamente')
      return
    }

    // Atualiza URL para indicar que o modal está aberto
    try {
      const url = new URL(window.location.href)
      url.searchParams.set('changelog', 'open')
      window.history.replaceState({}, '', url.toString())
    } catch (err) {
      logger.error('Erro ao atualizar URL:', err)
    }

    const initialData = getCachedChangelog()

    // Atualiza a assinatura de últimas versões vistas ao abrir o modal
    const signature = computeChangelogSignature(initialData)
    setLastViewedSignature(signature)

    openModal({
      component: ChangelogModal,
      title: 'Changelog',
      subtitle: 'Novidades e melhorias do sistema',
      icon: 'Sparkles',
      size: 'xl',
      variant: 'modal',
      props: {
        initialData,
      },
    })
  }

  const markModalAsClosed = () => {
    modalClosedTime = Date.now()
    logger.log('[Changelog] Modal fechado, cooldown ativado')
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
    // Aguarda a verificação completar
    await checkChangelog()

    // Verifica se o modal deve ser aberto pela URL
    const shouldOpenFromUrl = checkUrlForChangelog()

    // Validação rigorosa: só abre se realmente houver versões não vistas
    const hasUnviewedVersions = hasUnviewed.value === true &&
      unviewedCount.value > 0 &&
      !loading.value

    logger.log('[Changelog] Verificação de abertura automática:', {
      hasUnviewed: hasUnviewed.value,
      unviewedCount: unviewedCount.value,
      hasUnviewedVersions,
      shouldOpenFromUrl,
      loading: loading.value
    })

    if (hasUnviewedVersions) {
      // Pequeno delay para não abrir imediatamente ao carregar a página
      logger.log('[Changelog] Abrindo modal automaticamente - há versões não vistas')
      setTimeout(() => {
        openChangelogModal()
      }, 1000)
    } else {
      // Se a URL pedir para abrir mas não houver versões não vistas,
      // remove o parâmetro da URL para evitar abrir novamente
      if (shouldOpenFromUrl) {
        logger.log('[Changelog] URL pede para abrir, mas não há versões não vistas. Removendo parâmetro da URL.')
        try {
          const url = new URL(window.location.href)
          url.searchParams.delete('changelog')
          window.history.replaceState({}, '', url.toString())
        } catch (err) {
          logger.error('Erro ao limpar parâmetro changelog da URL:', err)
        }
      } else {
        logger.log('[Changelog] Modal não será aberto - não há versões não vistas e não há parâmetro na URL')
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
    markModalAsClosed,
  }
}

