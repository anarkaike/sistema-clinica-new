import { createI18n } from 'vue-i18n'
import ptBR from './messages/pt-BR'
import enUS from './messages/en-US'

export const i18n = createI18n({
  legacy: false,
  globalInjection: true,
  locale: 'pt-BR',
  fallbackLocale: 'pt-BR',
  messages: { 'pt-BR': ptBR, 'en-US': enUS }
})

export type MessageSchema = typeof ptBR
