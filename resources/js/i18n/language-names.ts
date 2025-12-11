// Nomes dos idiomas em seus próprios idiomas (nomes nativos)
export const nativeLanguageNames: Record<string, string> = {
  'pt-BR': 'Português',
  'en-US': 'English',
  'es-ES': 'Español',
  'ja-JP': '日本語',
  'zh-CN': '简体中文',
  'fr-FR': 'Français',
  'it-IT': 'Italiano',
  'de-DE': 'Deutsch'
}

// Nomes dos idiomas em diferentes idiomas
const languageTranslations: Record<string, Record<string, string>> = {
  // Português (Brasil)
  'pt-BR': {
    'pt-BR': 'Português',
    'en-US': 'Inglês',
    'es-ES': 'Espanhol',
    'ja-JP': 'Japonês',
    'zh-CN': 'Chinês',
    'fr-FR': 'Francês',
    'it-IT': 'Italiano',
    'de-DE': 'Alemão'
  },
  // English (US)
  'en-US': {
    'pt-BR': 'Portuguese',
    'en-US': 'English',
    'es-ES': 'Spanish',
    'ja-JP': 'Japanese',
    'zh-CN': 'Chinese',
    'fr-FR': 'French',
    'it-IT': 'Italian',
    'de-DE': 'German'
  },
  // Español (España)
  'es-ES': {
    'pt-BR': 'Portugués',
    'en-US': 'Inglés',
    'es-ES': 'Español',
    'ja-JP': 'Japonés',
    'zh-CN': 'Chino',
    'fr-FR': 'Francés',
    'it-IT': 'Italiano',
    'de-DE': 'Alemán'
  },
  // 日本語 (日本)
  'ja-JP': {
    'pt-BR': 'ポルトガル語',
    'en-US': '英語',
    'es-ES': 'スペイン語',
    'ja-JP': '日本語',
    'zh-CN': '中国語',
    'fr-FR': 'フランス語',
    'it-IT': 'イタリア語',
    'de-DE': 'ドイツ語'
  },
  // 简体中文 (中国)
  'zh-CN': {
    'pt-BR': '葡萄牙语',
    'en-US': '英语',
    'es-ES': '西班牙语',
    'ja-JP': '日语',
    'zh-CN': '中文',
    'fr-FR': '法语',
    'it-IT': '意大利语',
    'de-DE': '德语'
  },
  // Français (France)
  'fr-FR': {
    'pt-BR': 'Portugais',
    'en-US': 'Anglais',
    'es-ES': 'Espagnol',
    'ja-JP': 'Japonais',
    'zh-CN': 'Chinois',
    'fr-FR': 'Français',
    'it-IT': 'Italien',
    'de-DE': 'Allemand'
  },
  // Italiano (Italia)
  'it-IT': {
    'pt-BR': 'Portoghese',
    'en-US': 'Inglese',
    'es-ES': 'Spagnolo',
    'ja-JP': 'Giapponese',
    'zh-CN': 'Cinese',
    'fr-FR': 'Francese',
    'it-IT': 'Italiano',
    'de-DE': 'Tedesco'
  },
  // Deutsch (Deutschland)
  'de-DE': {
    'pt-BR': 'Portugiesisch',
    'en-US': 'Englisch',
    'es-ES': 'Spanisch',
    'ja-JP': 'Japanisch',
    'zh-CN': 'Chinesisch',
    'fr-FR': 'Französisch',
    'it-IT': 'Italienisch',
    'de-DE': 'Deutsch'
  }
}

// Função para obter o nome formatado do idioma
export function getFormattedLanguageName(localeCode: string, currentLocale: string): string {
  const nativeName = nativeLanguageNames[localeCode] || localeCode
  const translatedName = languageTranslations[currentLocale]?.[localeCode] || nativeName
  
  // Se o nome nativo for igual ao traduzido, retorna apenas o nome nativo
  if (nativeName === translatedName) {
    return nativeName
  }
  
  return `${nativeName} (${translatedName})`
}
