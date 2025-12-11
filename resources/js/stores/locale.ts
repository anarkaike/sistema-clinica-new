import { defineStore } from 'pinia';
import { ref, watch, computed } from 'vue';
import { i18n } from '../i18n';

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
    if (!availableLocales.some(l => l.code === locale)) {
      console.warn(`Locale ${locale} is not available`);
      return false;
    }
    
    try {
      // Atualiza o estado local
      current.value = locale;
      
      // Atualiza o localStorage
      if (typeof window !== 'undefined') {
        localStorage.setItem('userLocale', locale);
        document.documentElement.lang = locale.split('-')[0];
      }
      
      // Atualiza o i18n
      i18n.global.locale.value = locale as any;
      
      // A configuração do dayjs foi movida para app.js
      // para evitar conflitos com o Ant Design Vue
      
      return true;
    } catch (error) {
      console.error('[Locale] Error setting locale:', error);
      return false;
    }
  }

  // Observa mudanças no idioma para persistir
  watch(current, async (newLocale) => {
    if (newLocale) {
      await setLocale(newLocale);
    }
  }, { immediate: true });

  return { 
    current,
    locale, // Propriedade computada para compatibilidade
    availableLocales,
    setLocale,
    init
  };
});
