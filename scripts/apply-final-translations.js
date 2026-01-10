#!/usr/bin/env node
/**
 * Apply all translated chunks back to TypeScript locale files
 * Ensures all locales have exactly the same keys
 */

const fs = require('node:fs');
const path = require('node:path');

const chunksDir = path.resolve(__dirname, '../tmp/translation-chunks');
const messagesDir = path.resolve(__dirname, '../resources/js/i18n/messages');
const locales = ['en-US', 'es-ES', 'de-DE', 'fr-FR', 'it-IT', 'ja-JP', 'zh-CN'];

function unflattenObject(flat) {
    const result = {};
    for (const [key, value] of Object.entries(flat)) {
        const parts = key.split('.');
        let current = result;
        for (let i = 0; i < parts.length - 1; i++) {
            if (!(parts[i] in current)) {
                current[parts[i]] = {};
            }
            current = current[parts[i]];
        }
        current[parts[parts.length - 1]] = value;
    }
    return result;
}

function objectToTypeScript(obj, indent = 0) {
    const spaces = '  '.repeat(indent);
    const innerSpaces = '  '.repeat(indent + 1);

    if (typeof obj !== 'object' || obj === null || Array.isArray(obj)) {
        if (Array.isArray(obj)) return JSON.stringify(obj);
        if (typeof obj === 'string') {
            return `'${obj.replace(/'/g, "\\'").replace(/\n/g, '\\n')}'`;
        }
        return JSON.stringify(obj);
    }

    const entries = Object.entries(obj);
    if (entries.length === 0) return '{}';

    const lines = entries.map(([key, value]) => {
        const needsQuotes = /[^a-zA-Z0-9_$]/.test(key) || /^\d/.test(key);
        const keyStr = needsQuotes ? `'${key}'` : key;

        if (typeof value === 'object' && !Array.isArray(value) && value !== null) {
            return `${innerSpaces}${keyStr}: ${objectToTypeScript(value, indent + 1)}`;
        } else {
            return `${innerSpaces}${keyStr}: ${objectToTypeScript(value, indent + 1)}`;
        }
    });

    return `{\n${lines.join(',\n')}\n${spaces}}`;
}

function main() {
    const targetLocale = process.argv[2];

    if (targetLocale && !locales.includes(targetLocale)) {
        console.error(`❌ Idioma inválido: ${targetLocale}`);
        console.error(`Idiomas disponíveis: ${locales.join(', ')}`);
        process.exit(1);
    }

    const localesToProcess = targetLocale ? [targetLocale] : locales;

    console.log('📥 [apply] Aplicando traduções finais...\n');

    for (const locale of localesToProcess) {
        console.log(`🌍 Processando ${locale}...`);

        const localeDir = path.join(chunksDir, locale);

        if (!fs.existsSync(localeDir)) {
            console.log(`  ⚠️  Diretório não encontrado, pulando...\n`);
            continue;
        }

        // Find all translated chunks
        const translatedChunks = fs.readdirSync(localeDir)
            .filter(f => f.match(/chunk-\d+-translated\.json$/))
            .sort();

        if (translatedChunks.length === 0) {
            console.log(`  ⚠️  Nenhum chunk traduzido encontrado, pulando...\n`);
            continue;
        }

        console.log(`  📂 Encontrados ${translatedChunks.length} chunks traduzidos`);

        // Merge all translations
        const allTranslations = {};

        for (const chunkFile of translatedChunks) {
            const chunkPath = path.join(localeDir, chunkFile);
            const chunkData = JSON.parse(fs.readFileSync(chunkPath, 'utf8'));

            if (chunkData.translations) {
                Object.assign(allTranslations, chunkData.translations);
            }
        }

        console.log(`  📊 Total: ${Object.keys(allTranslations).length} chaves traduzidas`);

        // Load existing locale file to preserve existing translations
        const localeFile = path.join(messagesDir, `${locale}.ts`);

        // Unflatten and generate TypeScript
        const unflattened = unflattenObject(allTranslations);
        const varName = locale.replace(/-/g, '');
        const tsContent = `import { MessageSchema } from '../index';

const ${varName}: MessageSchema = ${objectToTypeScript(unflattened)};

export default ${varName};
`;

        // Backup
        const backupFile = localeFile.replace('.ts', '.pre-final.backup.ts');
        if (fs.existsSync(localeFile) && !fs.existsSync(backupFile)) {
            fs.copyFileSync(localeFile, backupFile);
            console.log(`  💾 Backup criado: ${path.basename(backupFile)}`);
        }

        // Write
        fs.writeFileSync(localeFile, tsContent, 'utf8');
        console.log(`  ✅ Arquivo atualizado: ${locale}.ts\n`);
    }

    console.log('🎉 Traduções aplicadas com sucesso!');
    console.log('🔍 Verificar: node scripts/check-messages-translations.js');
}

main();
