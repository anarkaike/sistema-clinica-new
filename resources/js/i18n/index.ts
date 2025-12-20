import { createI18n } from 'vue-i18n'
import ptBR from './messages/pt-BR'
import enUS from './messages/en-US'
import esES from './messages/es-ES'
import jaJP from './messages/ja-JP'
import zhCN from './messages/zh-CN'
import frFR from './messages/fr-FR'
import itIT from './messages/it-IT'
import deDE from './messages/de-DE'

export const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: 'pt-BR',
  fallbackLocale: 'pt-BR',
  messages: {
    'pt-BR': ptBR,
    'en-US': enUS,
    'es-ES': esES,
    'ja-JP': jaJP,
    'zh-CN': zhCN,
    'fr-FR': frFR,
    'it-IT': itIT,
    'de-DE': deDE
  }
})

/**
 * Função auxiliar para acessar valores aninhados em objetos usando notação de ponto
 */
function getNestedValue(obj: any, path: string): any {
  return path.split('.').reduce((current, key) => current?.[key], obj)
}

/**
 * Função de tradução que funciona durante a inicialização e após.
 * Durante a inicialização, acessa as mensagens diretamente.
 * Após a inicialização, traduz usando a instância do i18n.
 */
export function t(key: string, params?: Record<string, any>): string {
  try {
    // Tenta usar i18n se estiver disponível
    if (i18n.global && typeof (i18n.global as any).t === 'function') {
      const translated = (i18n.global as any).t(key, params)
      if (translated && translated !== key) {
        return translated
      }
    }

    // Durante inicialização, tenta acessar diretamente das mensagens pt-BR
    // Isso permite que t() funcione mesmo quando chamada durante a construção do objeto de mensagens
    try {
      const value = getNestedValue(ptBR, key)
      if (value && typeof value === 'string') {
        // Aplica parâmetros se fornecidos
        if (params) {
          return value.replace(/\{(\w+)\}/g, (match, paramKey) => {
            return params[paramKey] !== undefined ? String(params[paramKey]) : match
          })
        }
        return value
      }
    } catch (e) {
      // Ignora erros ao acessar propriedades que ainda não existem durante construção
    }
  } catch (e) {
    // Ignora erros durante inicialização
  }
  return key
}

export type MessageSchema = Record<string, any>
