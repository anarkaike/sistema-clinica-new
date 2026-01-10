#!/usr/bin/env node
/**
 * Import translated i18n keys from JSON files
 * Applies translations back to TypeScript locale files
 */

const fs = require('node:fs');
const path = require('node:path');

const messagesDir = path.resolve(__dirname, '../resources/js/i18n/messages');
const inputDir = path.resolve(__dirname, '../tmp/translations');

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
    console.log('📥 [import] Importando traduções...\n');

    if (!fs.existsSync(inputDir)) {
        console.error(`❌ [import] Diretório ${inputDir} não encontrado.`);
        console.error('Execute primeiro: node scripts/export-for-translation.js');
        process.exit(1);
    }

    const files = fs.readdirSync(inputDir).filter(f => f.endsWith('.json'));

    if (files.length === 0) {
        console.error('❌ [import] Nenhum arquivo de tradução encontrado.');
        process.exit(1);
    }

    for (const file of files) {
        const locale = file.replace('.json', '');
        const inputFile = path.join(inputDir, file);
        const outputFile = path.join(messagesDir, `${locale}.ts`);

        console.log(`\n🌍 [import] Processando ${locale}...`);

        const data = JSON.parse(fs.readFileSync(inputFile, 'utf8'));

        // Check if translations are filled
        const translated = data.translations.filter(t => t.translation && t.translation.trim());
        const total = data.translations.length;

        if (translated.length === 0) {
            console.log(`  ⚠️  Nenhuma tradução preenchida, pulando...`);
            continue;
        }

        console.log(`  📊 ${translated.length}/${total} chaves traduzidas (${Math.round(translated.length / total * 100)}%)`);

        // Build flat object with translations
        const flat = {};
        for (const item of data.translations) {
            flat[item.key] = item.translation || item.source; // Fallback to source if not translated
        }

        // Unflatten and generate TypeScript
        const unflattened = unflattenObject(flat);
        const varName = locale.replace(/-/g, '');
        const tsContent = `import { MessageSchema } from '../index';

const ${varName}: MessageSchema = ${objectToTypeScript(unflattened)};

export default ${varName};
`;

        // Backup
        const backupFile = outputFile.replace('.ts', '.pre-import.backup.ts');
        if (fs.existsSync(outputFile) && !fs.existsSync(backupFile)) {
            fs.copyFileSync(outputFile, backupFile);
        }

        // Write
        fs.writeFileSync(outputFile, tsContent, 'utf8');
        console.log(`  ✅ Importado e salvo!`);
    }

    console.log('\n🎉 [import] Importação completa!');
    console.log('🔍 Execute: node scripts/check-messages-translations.js');
}

main();
