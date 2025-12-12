import { describe, it, expect } from 'vitest'
import enUS from '../en-US'
import ptBR from '../pt-BR'
import esES from '../es-ES'
import frFR from '../fr-FR'
import deDE from '../de-DE'
import itIT from '../it-IT'
import jaJP from '../ja-JP'
import zhCN from '../zh-CN'

const locales: Record<string, any> = {
  'en-US': enUS,
  'pt-BR': ptBR,
  'es-ES': esES,
  'fr-FR': frFR,
  'de-DE': deDE,
  'it-IT': itIT,
  'ja-JP': jaJP,
  'zh-CN': zhCN,
}

describe('entities.marketVertical translations', () => {
  it('has label and placeholder in all locales', () => {
    for (const messages of Object.values(locales)) {
      const label = messages.entities?.marketVertical?.label
      const placeholder = messages.entities?.marketVertical?.placeholder
      expect(typeof label).toBe('string')
      expect(label.length).toBeGreaterThan(0)
      expect(typeof placeholder).toBe('string')
      expect(placeholder.length).toBeGreaterThan(0)
    }
  })
})

