#!/usr/bin/env node
/**
 * Smart translation sync - uses pt-BR as master and preserves existing translations
 * Only copies pt-BR values for missing keys (better than nothing until proper translation)
 */

const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const vm = require('node:vm');

const messagesDir = path.resolve(__dirname, '../resources/js/i18n/messages');
const sourceLocale = 'pt-BR';
const targetLocales = ['en-US', 'es-ES', 'de-DE', 'fr-FR', 'it-IT', 'ja-JP', 'zh-CN'];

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
    console.log('🔄 [smart-sync] Sincronização inteligente de traduções...\n');

    // Load source (pt-BR)
    const sourceFile = path.join(messagesDir, `${sourceLocale}.ts`);
    const sourceObj = loadTsModule(sourceFile);
    const sourceFlat = flattenObject(sourceObj);

    console.log(`📖 Carregadas ${Object.keys(sourceFlat).length} chaves de ${sourceLocale}\n`);

    for (const targetLang of targetLocales) {
        console.log(`🌍 Processando ${targetLang}...`);

        const targetFile = path.join(messagesDir, `${targetLang}.ts`);
        const targetObj = loadTsModule(targetFile);
        const targetFlat = flattenObject(targetObj);

        // Merge: keep existing translations, add missing from pt-BR
        let added = 0;
        for (const [key, value] of Object.entries(sourceFlat)) {
            if (!(key in targetFlat)) {
                targetFlat[key] = value; // Use pt-BR as fallback
                added++;
            }
        }

        if (added > 0) {
            const merged = unflattenObject(targetFlat);
            const varName = targetLang.replace(/-/g, '');
            const tsContent = `import { MessageSchema } from '../index';

const ${varName}: MessageSchema = ${objectToTypeScript(merged)};

export default ${varName};
`;

            // Backup
            const backupFile = targetFile.replace('.ts', '.pre-smart-sync.backup.ts');
            if (!fs.existsSync(backupFile)) {
                fs.copyFileSync(targetFile, backupFile);
            }

            fs.writeFileSync(targetFile, tsContent, 'utf8');
            console.log(`  ✓ Adicionadas ${added} chaves (usando pt-BR como fallback)`);
        } else {
            console.log(`  ✓ Já completo`);
        }
    }

    console.log('\n✅ Sincronização completa!');
    console.log('\n⚠️  NOTA: Chaves faltantes foram preenchidas com valores em pt-BR');
    console.log('Para traduções profissionais, você precisará:');
    console.log('1. Configurar API keys válidas no .env (Gemini ou OpenAI)');
    console.log('2. Ou usar um serviço externo de tradução');
    console.log('\n🔍 Verificar: node scripts/check-messages-translations.js');
}

main();
