#!/usr/bin/env node
/**
 * Sync i18n translations across all locales
 * Deep merges en-US structure into other locales, preserving existing translations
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

function deepMerge(target, source, markNew = false) {
    const result = { ...target };

    for (const [key, sourceValue] of Object.entries(source)) {
        if (!(key in result)) {
            // Key doesn't exist in target, add it
            if (typeof sourceValue === 'object' && !Array.isArray(sourceValue) && sourceValue !== null) {
                result[key] = deepMerge({}, sourceValue, markNew);
            } else {
                result[key] = sourceValue;
            }
        } else {
            // Key exists, merge if both are objects
            const targetValue = result[key];
            if (
                typeof targetValue === 'object' && !Array.isArray(targetValue) && targetValue !== null &&
                typeof sourceValue === 'object' && !Array.isArray(sourceValue) && sourceValue !== null
            ) {
                result[key] = deepMerge(targetValue, sourceValue, markNew);
            }
            // If target has the key and it's a primitive, keep the target value (existing translation)
        }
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
    const referenceFile = path.join(messagesDir, `${referenceLocale}.ts`);

    if (!fs.existsSync(referenceFile)) {
        console.error(`[sync] Reference locale ${referenceLocale} not found.`);
        process.exit(1);
    }

    console.log(`[sync] Loading reference locale: ${referenceLocale}`);
    const referenceObj = loadTsModule(referenceFile);

    const files = fs.readdirSync(messagesDir).filter(f => f.endsWith('.ts') && f !== `${referenceLocale}.ts`);

    for (const file of files) {
        const localeId = file.replace(/\.ts$/, '');
        const localeFile = path.join(messagesDir, file);

        console.log(`\n[sync] Processing ${localeId}...`);

        const localeObj = loadTsModule(localeFile);
        const merged = deepMerge(localeObj, referenceObj, true);

        // Generate TypeScript file
        const tsContent = `import { MessageSchema } from '../index';

const ${localeId.replace(/-/g, '')}: MessageSchema = ${objectToTypeScript(merged)};

export default ${localeId.replace(/-/g, '')};
`;

        // Backup original
        const backupFile = localeFile.replace('.ts', '.backup.ts');
        fs.copyFileSync(localeFile, backupFile);

        // Write new file
        fs.writeFileSync(localeFile, tsContent, 'utf8');
        console.log(`[sync] ✓ Synced ${localeId} (backup: ${path.basename(backupFile)})`);
    }

    console.log('\n[sync] ✅ All locales synced!');
    console.log('[sync] 💡 Backups created with .backup.ts extension');
    console.log('[sync] 🔍 Review changes and translate entries matching en-US values');
}

main();
