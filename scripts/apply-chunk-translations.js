#!/usr/bin/env node
/**
 * Apply chunk translations back to TypeScript locale files
 */

const fs = require('node:fs');
const path = require('node:path');

const messagesDir = path.resolve(__dirname, '../resources/js/i18n/messages');
const chunksDir = path.resolve(__dirname, '../tmp/ai-prompts');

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
    const locale = process.argv[2];

    if (!locale) {
        console.error('❌ Uso: node scripts/apply-chunk-translations.js <locale>');
        console.error('Exemplo: node scripts/apply-chunk-translations.js en-US');
        process.exit(1);
    }

    console.log(`📥 [apply] Aplicando traduções para ${locale}...\n`);

    const localeDir = path.join(chunksDir, locale);

    if (!fs.existsSync(localeDir)) {
        console.error(`❌ Diretório ${localeDir} não encontrado.`);
        console.error('Execute primeiro: node scripts/prepare-ai-translation-prompts.js');
        process.exit(1);
    }

    // Find all translated chunk files
    const files = fs.readdirSync(localeDir)
        .filter(f => f.match(/chunk-\d+-translated\.json$/))
        .sort();

    if (files.length === 0) {
        console.error(`❌ Nenhum arquivo *-translated.json encontrado em ${localeDir}`);
        console.error('Traduza os chunks primeiro seguindo as instruções em TRANSLATE.md');
        process.exit(1);
    }

    console.log(`📂 Encontrados ${files.length} chunks traduzidos\n`);

    // Merge all translations
    const allTranslations = {};

    for (const file of files) {
        const filePath = path.join(localeDir, file);
        const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

        if (data.translations) {
            Object.assign(allTranslations, data.translations);
            console.log(`  ✓ ${file}: ${Object.keys(data.translations).length} chaves`);
        }
    }

    const totalKeys = Object.keys(allTranslations).length;
    console.log(`\n📊 Total: ${totalKeys} chaves traduzidas`);

    // Unflatten and generate TypeScript
    const unflattened = unflattenObject(allTranslations);
    const varName = locale.replace(/-/g, '');
    const tsContent = `import { MessageSchema } from '../index';

const ${varName}: MessageSchema = ${objectToTypeScript(unflattened)};

export default ${varName};
`;

    // Backup and write
    const outputFile = path.join(messagesDir, `${locale}.ts`);
    const backupFile = outputFile.replace('.ts', '.pre-chunks.backup.ts');

    if (fs.existsSync(outputFile) && !fs.existsSync(backupFile)) {
        fs.copyFileSync(outputFile, backupFile);
        console.log(`\n💾 Backup criado: ${path.basename(backupFile)}`);
    }

    fs.writeFileSync(outputFile, tsContent, 'utf8');
    console.log(`✅ Arquivo atualizado: ${locale}.ts`);

    console.log('\n🎉 Tradução aplicada com sucesso!');
    console.log('🔍 Execute: node scripts/check-messages-translations.js');
}

main();
