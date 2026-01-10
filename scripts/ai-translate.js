#!/usr/bin/env node
/**
 * AI-powered translation script
 * Translates all i18n keys from pt-BR to other languages using Laravel AI API
 */

const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const vm = require('node:vm');
const http = require('node:http');

const messagesDir = path.resolve(__dirname, '../resources/js/i18n/messages');
const sourceLocale = 'pt-BR';
const targetLocales = ['en-US', 'es-ES', 'de-DE', 'fr-FR', 'it-IT', 'ja-JP', 'zh-CN'];

// Language names for AI context
const languageNames = {
    'en-US': 'English (US)',
    'es-ES': 'Spanish (Spain)',
    'de-DE': 'German',
    'fr-FR': 'French',
    'it-IT': 'Italian',
    'ja-JP': 'Japanese',
    'zh-CN': 'Chinese (Simplified)'
};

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

async function callLaravelAI(prompt) {
    return new Promise((resolve, reject) => {
        const postData = JSON.stringify({
            prompt,
            temperature: 0.3,
            max_tokens: 4000
        });

        const options = {
            hostname: 'localhost',
            port: 8000,
            path: '/api/ai/translate',
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(postData),
                'Accept': 'application/json'
            }
        };

        const req = http.request(options, (res) => {
            let data = '';

            res.on('data', (chunk) => {
                data += chunk;
            });

            res.on('end', () => {
                try {
                    const response = JSON.parse(data);
                    resolve(response);
                } catch (error) {
                    reject(new Error(`Failed to parse response: ${error.message}`));
                }
            });
        });

        req.on('error', (error) => {
            reject(error);
        });

        req.write(postData);
        req.end();
    });
}

async function translateBatch(translations, targetLang) {
    const entries = Object.entries(translations);
    const batchSize = 50; // Translate 50 keys at a time
    const results = {};

    console.log(`  [${targetLang}] Translating ${entries.length} keys in batches of ${batchSize}...`);

    for (let i = 0; i < entries.length; i += batchSize) {
        const batch = entries.slice(i, i + batchSize);
        const batchNum = Math.floor(i / batchSize) + 1;
        const totalBatches = Math.ceil(entries.length / batchSize);

        console.log(`  [${targetLang}] Batch ${batchNum}/${totalBatches} (${batch.length} keys)...`);

        const prompt = `You are a professional translator. Translate the following i18n key-value pairs from Portuguese (Brazil) to ${languageNames[targetLang]}.

IMPORTANT RULES:
1. Preserve all placeholders like {count}, {name}, {date}, etc.
2. Preserve HTML tags if present
3. Keep technical terms in English when appropriate (e.g., "API", "Dashboard", "Email")
4. Maintain the same tone and formality level
5. Return ONLY a JSON object with the same keys and translated values
6. Do NOT add explanations or comments

Input (Portuguese):
${JSON.stringify(Object.fromEntries(batch), null, 2)}

Output (${languageNames[targetLang]} - JSON only):`;

        try {
            const response = await callLaravelAI(prompt);

            if (response.success && response.translation) {
                const translated = JSON.parse(response.translation);
                Object.assign(results, translated);
            } else {
                console.warn(`  [${targetLang}] Batch ${batchNum} failed, using fallback...`);
                // Fallback: keep original values
                for (const [key, value] of batch) {
                    results[key] = value;
                }
            }

            // Rate limiting
            await new Promise(resolve => setTimeout(resolve, 1000));

        } catch (error) {
            console.error(`  [${targetLang}] Error in batch ${batchNum}:`, error.message);
            // Fallback: keep original values
            for (const [key, value] of batch) {
                results[key] = value;
            }
        }
    }

    return results;
}

async function main() {
    console.log('[ai-translate] Starting AI-powered translation...\n');

    // Load source locale (pt-BR)
    const sourceFile = path.join(messagesDir, `${sourceLocale}.ts`);
    if (!fs.existsSync(sourceFile)) {
        console.error(`[ai-translate] Source locale ${sourceLocale} not found.`);
        process.exit(1);
    }

    console.log(`[ai-translate] Loading source: ${sourceLocale}`);
    const sourceObj = loadTsModule(sourceFile);
    const sourceFlat = flattenObject(sourceObj);

    console.log(`[ai-translate] Found ${Object.keys(sourceFlat).length} keys in ${sourceLocale}\n`);

    // Process each target locale
    for (const targetLang of targetLocales) {
        console.log(`\n[ai-translate] Processing ${targetLang} (${languageNames[targetLang]})...`);

        const targetFile = path.join(messagesDir, `${targetLang}.ts`);
        const targetObj = loadTsModule(targetFile);
        const targetFlat = flattenObject(targetObj);

        // Find keys that need translation (values matching source or other languages)
        const needsTranslation = {};
        for (const [key, sourceValue] of Object.entries(sourceFlat)) {
            if (typeof sourceValue === 'string' && sourceValue.trim()) {
                needsTranslation[key] = sourceValue;
            }
        }

        if (Object.keys(needsTranslation).length === 0) {
            console.log(`  [${targetLang}] No keys need translation, skipping.`);
            continue;
        }

        // Translate in batches
        const translated = await translateBatch(needsTranslation, targetLang);

        // Merge translations
        const merged = { ...targetFlat, ...translated };
        const unflattened = unflattenObject(merged);

        // Generate TypeScript file
        const varName = targetLang.replace(/-/g, '');
        const tsContent = `import { MessageSchema } from '../index';

const ${varName}: MessageSchema = ${objectToTypeScript(unflattened)};

export default ${varName};
`;

        // Backup
        const backupFile = targetFile.replace('.ts', '.pre-ai.backup.ts');
        if (!fs.existsSync(backupFile)) {
            fs.copyFileSync(targetFile, backupFile);
        }

        // Write
        fs.writeFileSync(targetFile, tsContent, 'utf8');
        console.log(`  [${targetLang}] ✓ Translated and saved (backup: ${path.basename(backupFile)})`);
    }

    console.log('\n[ai-translate] ✅ Translation complete!');
    console.log('[ai-translate] 🔍 Run check-messages-translations.js to verify');
}

main().catch(error => {
    console.error('[ai-translate] Fatal error:', error);
    process.exit(1);
});
