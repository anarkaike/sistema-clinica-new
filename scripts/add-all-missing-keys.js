#!/usr/bin/env node
/**
 * Add all missing i18n keys to pt-BR and propagate to all locales
 */

const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const vm = require('node:vm');

const messagesDir = path.resolve(__dirname, '../resources/js/i18n/messages');
const reportPath = path.resolve(__dirname, '../tmp/missing-i18n-keys.json');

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

function generatePlaceholderValue(key) {
    // Generate a readable placeholder based on the key
    const lastPart = key.split('.').pop();

    // Convert camelCase or snake_case to readable text
    const readable = lastPart
        .replace(/([A-Z])/g, ' $1')
        .replace(/_/g, ' ')
        .trim()
        .toLowerCase();

    // Capitalize first letter
    return readable.charAt(0).toUpperCase() + readable.slice(1);
}

function main() {
    console.log('🔧 [add-missing] Adicionando chaves faltantes...\n');

    if (!fs.existsSync(reportPath)) {
        console.error('❌ Relatório não encontrado. Execute find-missing-i18n-keys.js primeiro.');
        process.exit(1);
    }

    const missingKeys = JSON.parse(fs.readFileSync(reportPath, 'utf8'));

    if (missingKeys.length === 0) {
        console.log('✅ Nenhuma chave faltando!');
        return;
    }

    console.log(`📊 Adicionando ${missingKeys.length} chaves faltantes em pt-BR...\n`);

    // Load pt-BR
    const ptBRFile = path.join(messagesDir, 'pt-BR.ts');
    const ptBRObj = loadTsModule(ptBRFile);
    const ptBRFlat = flattenObject(ptBRObj);

    // Add missing keys with placeholder values
    let added = 0;
    for (const { key } of missingKeys) {
        if (!(key in ptBRFlat)) {
            ptBRFlat[key] = generatePlaceholderValue(key);
            added++;
            console.log(`  + ${key} = "${ptBRFlat[key]}"`);
        }
    }

    console.log(`\n✅ ${added} chaves adicionadas em pt-BR`);

    // Save pt-BR
    const ptBRUnflattened = unflattenObject(ptBRFlat);
    const ptBRContent = `import { MessageSchema } from '../index';

const ptBR: MessageSchema = ${objectToTypeScript(ptBRUnflattened)};

export default ptBR;
`;

    // Backup
    const backupFile = ptBRFile.replace('.ts', '.pre-missing-keys.backup.ts');
    if (!fs.existsSync(backupFile)) {
        fs.copyFileSync(ptBRFile, backupFile);
    }

    fs.writeFileSync(ptBRFile, ptBRContent, 'utf8');

    console.log('\n🔄 Propagando para todos os idiomas...');
    console.log('Execute: node scripts/complete-translations.js');
}

main();
