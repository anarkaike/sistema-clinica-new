#!/usr/bin/env node
/**
 * Complete i18n translations - creates superset of all keys across all locales
 * Each locale gets all keys, using its own translation when available,
 * falling back to en-US, then to first available translation
 */

const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const vm = require('node:vm');

const messagesDir = path.resolve(__dirname, '../resources/js/i18n/messages');
const referenceLocale = 'en-US';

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
    const sandbox = {
        module,
        exports: module.exports,
        require,
    };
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
        if (Array.isArray(obj)) {
            return JSON.stringify(obj);
        }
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
    const files = fs.readdirSync(messagesDir)
        .filter(f => f.endsWith('.ts') && !f.includes('.backup'));

    console.log('[complete] Loading all locales...');

    // Load all locales
    const locales = new Map();
    for (const file of files) {
        const localeId = file.replace(/\.ts$/, '');
        const localeFile = path.join(messagesDir, file);
        const localeObj = loadTsModule(localeFile);
        locales.set(localeId, localeObj);
    }

    // Create superset of all keys
    console.log('[complete] Building superset of all keys...');
    const allFlat = new Map();

    for (const [localeId, obj] of locales.entries()) {
        const flat = flattenObject(obj);
        for (const [key, value] of Object.entries(flat)) {
            if (!allFlat.has(key)) {
                allFlat.set(key, new Map());
            }
            allFlat.get(key).set(localeId, value);
        }
    }

    console.log(`[complete] Found ${allFlat.size} unique keys across all locales`);

    // Complete each locale
    for (const [localeId, obj] of locales.entries()) {
        console.log(`\n[complete] Completing ${localeId}...`);

        const flat = flattenObject(obj);
        let added = 0;

        for (const [key, translations] of allFlat.entries()) {
            if (!(key in flat)) {
                // Key missing in this locale, find best translation
                let value = translations.get(localeId); // Shouldn't happen but check
                if (!value) value = translations.get(referenceLocale);
                if (!value) value = translations.values().next().value;

                flat[key] = value;
                added++;
            }
        }

        if (added > 0) {
            const completed = unflattenObject(flat);

            // Generate TypeScript file
            const varName = localeId.replace(/-/g, '');
            const tsContent = `import { MessageSchema } from '../index';

const ${varName}: MessageSchema = ${objectToTypeScript(completed)};

export default ${varName};
`;

            const localeFile = path.join(messagesDir, `${localeId}.ts`);

            // Backup if not already backed up
            const backupFile = localeFile.replace('.ts', '.backup.ts');
            if (!fs.existsSync(backupFile)) {
                fs.copyFileSync(localeFile, backupFile);
            }

            fs.writeFileSync(localeFile, tsContent, 'utf8');
            console.log(`[complete] ✓ Added ${added} keys to ${localeId}`);
        } else {
            console.log(`[complete] ✓ ${localeId} already complete`);
        }
    }

    console.log('\n[complete] ✅ All locales completed!');
    console.log('[complete] 🔍 Run check-messages-translations.js to verify');
}

main();
