import { defineStore } from 'pinia'
import dayjs from 'dayjs'
import 'dayjs/locale/pt-br'
import 'dayjs/locale/en'
import { i18n } from '../i18n'

const STORAGE_KEY = 'ui:locale'

type LocaleCode = 'pt-BR' | 'en-US'

export const useLocaleStore = defineStore('locale', {
  state: () => ({ locale: 'pt-BR' as LocaleCode }),
  actions: {
    init() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY) as LocaleCode | null
        if (raw) this.locale = raw
      } catch {}
      this.apply()
    },
    setLocale(code: LocaleCode) {
      this.locale = code
      try { localStorage.setItem(STORAGE_KEY, code) } catch {}
      this.apply()
    },
    apply() {
      const lang = this.locale === 'pt-BR' ? 'pt-br' : 'en'
      dayjs.locale(lang)
      i18n.global.locale.value = this.locale
    }
  }
})
