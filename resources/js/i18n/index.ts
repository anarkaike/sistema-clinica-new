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

export type MessageSchema = Record<string, any>
