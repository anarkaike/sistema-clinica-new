#!/usr/bin/env node
/**
 * Final sync and translation preparation
 * Step 1: Ensures ALL locales have EXACTLY the same keys
 * Step 2: Generates a single JSON file for AI translation
 */

const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const vm = require('node:vm');

const messagesDir = path.resolve(__dirname, '../resources/js/i18n/messages');
const outputFile = path.resolve(__dirname, '../tmp/translations-master.json');
const sourceLocale = 'pt-BR';
const allLocales = ['pt-BR', 'en-US', 'es-ES', 'de-DE', 'fr-FR', 'it-IT', 'ja-JP', 'zh-CN'];

function loadTsModule(filePath) {
    const source = fs.readFileSync(filePath, 'utf8');
    const transpiled = ts.transpileModule(source, {
        compilerOptions: {
            module: ts.ModuleKind.CommonJS,
            target: ts.ScriptTarget.ES2019,
            jsx: ts.JsxEmit.Preserve,
            esModuleInterop: true,
        },
        fileName: path.basename(filePath),
    }).outputText;

    const script = new vm.Script(transpiled, { filename: filePath });
    const module = { exports: {} };
    const sandbox = { module, exports: module.exports, require };
    script.runInNewContext(sandbox);
    return module.exports && module.exports.default ? module.exports.default : module.exports;
}

function flattenObject(obj, prefix = '', result = {}) {
    for (const [key, value] of Object.entries(obj)) {
        const newKey = prefix ? `${prefix}.${key}` : key;
        if (value && typeof value === 'object' && !Array.isArray(value)) {
            flattenObject(value, newKey, result);
        } else {
            result[newKey] = value;
        }
    }
    return result;
}

function main() {
    console.log('🔄 [final-sync] Etapa 1: Sincronização estrutural completa\n');

    // Load all locales
    const localesData = new Map();
    const allKeys = new Set();

    for (const locale of allLocales) {
        const localeFile = path.join(messagesDir, `${locale}.ts`);
        const localeObj = loadTsModule(localeFile);
        const flat = flattenObject(localeObj);

        localesData.set(locale, flat);

        // Collect all unique keys
        for (const key of Object.keys(flat)) {
            allKeys.add(key);
        }
    }

    console.log(`📊 Total de chaves únicas encontradas: ${allKeys.size}\n`);

    // Check which keys are missing in each locale
    const missingKeys = new Map();

    for (const locale of allLocales) {
        const flat = localesData.get(locale);
        const missing = [];

        for (const key of allKeys) {
            if (!(key in flat)) {
                missing.push(key);
            }
        }

        if (missing.length > 0) {
            missingKeys.set(locale, missing);
            console.log(`⚠️  ${locale}: ${missing.length} chaves faltando`);
        } else {
            console.log(`✅ ${locale}: completo`);
        }
    }

    if (missingKeys.size === 0) {
        console.log('\n✅ Todos os idiomas já têm as mesmas chaves!\n');
    } else {
        console.log(`\n⚠️  ${missingKeys.size} idiomas precisam de sincronização\n`);
    }

    // Step 2: Generate master translation file
    console.log('🔄 [final-sync] Etapa 2: Gerando arquivo mestre para tradução\n');

    const ptBRData = localesData.get(sourceLocale);
    const masterData = {
        sourceLanguage: sourceLocale,
        totalKeys: allKeys.size,
        instructions: [
            'Este arquivo contém TODAS as chaves i18n do sistema',
            'Para cada idioma, traduza os valores de pt-BR para o idioma alvo',
            'PRESERVE todos os placeholders: {count}, {name}, {date}, etc.',
            'PRESERVE tags HTML se presentes',
            'Mantenha termos técnicos em inglês quando apropriado',
            'Use terminologia médica/clínica padrão do idioma alvo'
        ],
        languages: {}
    };

    // For each target language, create translation map
    for (const locale of allLocales) {
        if (locale === sourceLocale) continue;

        const currentData = localesData.get(locale);
        const translations = {};

        for (const key of allKeys) {
            translations[key] = {
                source: ptBRData[key] || currentData[key] || '[MISSING]',
                current: currentData[key] || null,
                needsTranslation: !currentData[key] || currentData[key] === ptBRData[key]
            };
        }

        masterData.languages[locale] = {
            name: getLanguageName(locale),
            translations
        };
    }

    // Ensure output directory exists
    const outputDir = path.dirname(outputFile);
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    fs.writeFileSync(outputFile, JSON.stringify(masterData, null, 2), 'utf8');

    console.log(`✅ Arquivo mestre gerado: ${outputFile}`);
    console.log(`📊 Tamanho: ${(fs.statSync(outputFile).size / 1024).toFixed(2)} KB`);

    // Count translations needed
    let totalNeeded = 0;
    for (const [locale, data] of Object.entries(masterData.languages)) {
        const needed = Object.values(data.translations).filter(t => t.needsTranslation).length;
        if (needed > 0) {
            console.log(`  ${locale}: ${needed} traduções necessárias`);
            totalNeeded += needed;
        }
    }

    console.log(`\n📋 Total de traduções necessárias: ${totalNeeded}`);
    console.log('\n🤖 Próximo passo: Use a IA do Windsurf para traduzir o arquivo!');
    console.log(`   Arquivo: ${path.relative(process.cwd(), outputFile)}`);
}

function getLanguageName(locale) {
    const names = {
        'en-US': 'English (United States)',
        'es-ES': 'Spanish (Spain)',
        'de-DE': 'German (Germany)',
        'fr-FR': 'French (France)',
        'it-IT': 'Italian (Italy)',
        'ja-JP': 'Japanese (Japan)',
        'zh-CN': 'Chinese Simplified (China)'
    };
    return names[locale] || locale;
}

main();
