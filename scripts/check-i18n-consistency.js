const fs = require('fs');
const path = require('path');

const messagesDir = path.join(__dirname, '../resources/js/i18n/messages');
const locales = ['pt-BR', 'en-US', 'es-ES', 'ja-JP', 'zh-CN', 'fr-FR', 'it-IT', 'de-DE'];

// Função para obter todas as chaves de um objeto recursivamente
function getAllKeys(obj, prefix = '') {
  const keys = [];
  for (const key in obj) {
    const fullKey = prefix ? `${prefix}.${key}` : key;
    if (typeof obj[key] === 'object' && obj[key] !== null && !Array.isArray(obj[key])) {
      keys.push(...getAllKeys(obj[key], fullKey));
    } else {
      keys.push(fullKey);
    }
  }
  return keys;
}

// Carregar todos os arquivos de tradução
const translations = {};
for (const locale of locales) {
  const filePath = path.join(messagesDir, `${locale}.ts`);
  if (fs.existsSync(filePath)) {
    const content = fs.readFileSync(filePath, 'utf-8');
    // Remover export default e extrair o objeto
    const objMatch = content.match(/export default\s+({[\s\S]*});?\s*$/);
    if (objMatch) {
      try {
        // Converter para JSON válido (substituir aspas simples por duplas, etc)
        const jsonStr = objMatch[1]
          .replace(/'/g, '"')
          .replace(/(\w+):/g, '"$1":')
          .replace(/,\s*}/g, '}')
          .replace(/,\s*]/g, ']');
        translations[locale] = JSON.parse(jsonStr);
      } catch (e) {
        console.error(`Erro ao parsear ${locale}:`, e.message);
      }
    }
  }
}

// Obter todas as chaves de pt-BR como referência
const ptBRKeys = new Set(getAllKeys(translations['pt-BR'] || {}));

// Verificar chaves faltantes em cada idioma
console.log('=== Chaves faltantes por idioma ===\n');
for (const locale of locales) {
  if (locale === 'pt-BR') continue;
  
  const localeKeys = new Set(getAllKeys(translations[locale] || {}));
  const missing = [...ptBRKeys].filter(key => !localeKeys.has(key));
  
  if (missing.length > 0) {
    console.log(`${locale}: ${missing.length} chaves faltantes`);
    if (missing.length <= 20) {
      missing.forEach(key => console.log(`  - ${key}`));
    } else {
      missing.slice(0, 20).forEach(key => console.log(`  - ${key}`));
      console.log(`  ... e mais ${missing.length - 20} chaves`);
    }
    console.log('');
  } else {
    console.log(`${locale}: Todas as chaves presentes!\n`);
  }
}

// Verificar chaves extras (que existem em outros idiomas mas não em pt-BR)
console.log('\n=== Chaves extras (não em pt-BR) ===\n');
for (const locale of locales) {
  if (locale === 'pt-BR') continue;
  
  const localeKeys = new Set(getAllKeys(translations[locale] || {}));
  const extra = [...localeKeys].filter(key => !ptBRKeys.has(key));
  
  if (extra.length > 0) {
    console.log(`${locale}: ${extra.length} chaves extras`);
    if (extra.length <= 10) {
      extra.forEach(key => console.log(`  - ${key}`));
    } else {
      extra.slice(0, 10).forEach(key => console.log(`  - ${key}`));
      console.log(`  ... e mais ${extra.length - 10} chaves`);
    }
    console.log('');
  }
}
