import { logger } from '@/utils/logger'

/**
 * Sistema de sincronização entre abas usando BroadcastChannel API
 * Sincroniza atualizações de catalog stores entre múltiplas abas do mesmo tenant
 */

let channel: BroadcastChannel | null = null
const listeners = new Set<(data: any) => void>()

/**
 * Inicializa o canal de broadcast para um tenant específico
 */
export function initBroadcastChannel(businessId: number | null | undefined): void {
  if (typeof window === 'undefined' || !('BroadcastChannel' in window)) {
    return
  }

  const channelName = businessId
    ? `catalog-sync-business-${businessId}`
    : 'catalog-sync-global'

  if (channel) {
    channel.close()
  }

  channel = new BroadcastChannel(channelName)

  channel.onmessage = (event) => {
    listeners.forEach(listener => {
      try {
        listener(event.data)
      } catch (error) {
        logger.warn('Error in broadcast channel listener:', error)
      }
    })
  }
}

/**
 * Adiciona um listener para receber atualizações de outras abas
 */
export function onCatalogUpdate(callback: (data: { type: string; entity?: any; entityKey?: string; businessId?: number; entityId?: number }) => void): () => void {
  listeners.add(callback)

  return () => {
    listeners.delete(callback)
  }
}

/**
 * Envia uma atualização para outras abas
 */
export function broadcastCatalogUpdate(data: { type: string; entity?: any; entityKey?: string; businessId?: number }): void {
  if (!channel) {
    logger.warn('BroadcastChannel not initialized')
    return
  }

  try {
    channel.postMessage({
      ...data,
      timestamp: Date.now()
    })
  } catch (error) {
    logger.warn('Failed to broadcast catalog update:', error)
  }
}

/**
 * Fecha o canal de broadcast
 */
export function closeBroadcastChannel(): void {
  if (channel) {
    channel.close()
    channel = null
  }
  listeners.clear()
}

