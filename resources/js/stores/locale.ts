import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { i18n } from '../i18n';
import { logger } from '@/utils/logger';

const localeLogger = logger.withContext('LocaleStore');

// Função auxiliar para obter o idioma salvo no localStorage
const getSavedLocale = () => {
  if (typeof window === 'undefined') return 'pt-BR';
  return localStorage.getItem('userLocale') || 'pt-BR';
};

export const useLocaleStore = defineStore('locale', () => {
  // Inicializa com o valor salvo ou o padrão
  const current = ref<string>(getSavedLocale());

  const availableLocales = [
    { code: 'pt-BR', name: 'Português (Brasil)' },
    { code: 'es-ES', name: 'Español (España)' },
    { code: 'en-US', name: 'English (US)' },
    { code: 'ja-JP', name: '日本語 (日本)' },
    { code: 'zh-CN', name: '简体中文 (中国)' },
    { code: 'fr-FR', name: 'Français (France)' },
    { code: 'it-IT', name: 'Italiano (Italia)' },
    { code: 'de-DE', name: 'Deutsch (Deutschland)' }
  ];

  // Computed property para acessar o locale atual
  const locale = computed(() => current.value);

  // Inicializa o idioma
  function init() {
    const savedLocale = getSavedLocale();
    if (savedLocale && availableLocales.some(locale => locale.code === savedLocale)) {
      // Usa setTimeout para garantir que o DOM esteja pronto
      setTimeout(() => setLocale(savedLocale), 0);
    }
  }

  // Define o idioma atual
  async function setLocale(locale: string) {
    localeLogger.log('🌍 setLocale chamado com:', locale)
    localeLogger.log('📍 Locale atual antes da mudança:', current.value)

    if (!availableLocales.some(l => l.code === locale)) {
      logger.warn(`[LocaleStore] ⚠️ Locale ${locale} is not available`)
      return false;
    }

    try {
      // Atualiza o estado local
      logger.log('[LocaleStore] 🔄 Atualizando current.value...')
      current.value = locale;
      logger.log('[LocaleStore] ✅ current.value atualizado para:', current.value)

      // Atualiza o localStorage
      if (typeof window !== 'undefined') {
        logger.log('[LocaleStore] 💾 Salvando no localStorage...')
        localStorage.setItem('userLocale', locale);
        document.documentElement.lang = locale.split('-')[0];
        logger.log('[LocaleStore] ✅ LocalStorage atualizado:', localStorage.getItem('userLocale'))
        logger.log('[LocaleStore] ✅ document.documentElement.lang:', document.documentElement.lang)
      }

      // Atualiza o i18n
      logger.log('[LocaleStore] 🌐 Atualizando i18n.global.locale...')
      logger.log('[LocaleStore] 📍 i18n.global.locale antes:', i18n.global.locale.value)
      i18n.global.locale.value = locale as any;
      logger.log('[LocaleStore] ✅ i18n.global.locale depois:', i18n.global.locale.value)

      // A configuração do dayjs foi movida para app.js
      // para evitar conflitos com o Ant Design Vue

      return true;
    } catch (error) {
      logger.error('[LocaleStore] ❌ Error setting locale:', error);
      return false;
    }
  }

  return {
    current,
    locale, // Propriedade computada para compatibilidade
    availableLocales,
    setLocale,
    init
  };
});
