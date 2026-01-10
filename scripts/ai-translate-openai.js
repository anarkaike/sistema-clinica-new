#!/usr/bin/env node
/**
 * AI-powered translation using OpenAI API directly
 * Translates all i18n keys from pt-BR to other languages
 */

const fs = require('node:fs');
const path = require('node:path');
const https = require('node:https');
const ts = require('typescript');
const vm = require('node:vm');

const messagesDir = path.resolve(__dirname, '../resources/js/i18n/messages');
const sourceLocale = 'pt-BR';
const targetLocales = ['en-US', 'es-ES', 'de-DE', 'fr-FR', 'it-IT', 'ja-JP', 'zh-CN'];

// Load API key from .env
const envPath = path.resolve(__dirname, '../.env');
const envContent = fs.readFileSync(envPath, 'utf8');
const apiKeyMatch = envContent.match(/AI_OPENAI_API_KEY=(.+)/);
const OPENAI_API_KEY = apiKeyMatch ? apiKeyMatch[1].trim() : null;

if (!OPENAI_API_KEY) {
    console.error('[ai-translate] OpenAI API key not found in .env');
    process.exit(1);
}

const languageNames = {
    'en-US': 'English (United States)',
    'es-ES': 'Spanish (Spain)',
    'de-DE': 'German (Germany)',
    'fr-FR': 'French (France)',
    'it-IT': 'Italian (Italy)',
    'ja-JP': 'Japanese (Japan)',
    'zh-CN': 'Chinese Simplified (China)'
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

async function callOpenAI(prompt) {
    return new Promise((resolve, reject) => {
        const postData = JSON.stringify({
            model: 'gpt-4o-mini',
            messages: [
                {
                    role: 'system',
                    content: 'You are a professional translator. Return ONLY valid JSON without markdown formatting or explanations.'
                },
                {
                    role: 'user',
                    content: prompt
                }
            ],
            temperature: 0.3,
            max_tokens: 4000
        });

        const options = {
            hostname: 'api.openai.com',
            path: '/v1/chat/completions',
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${OPENAI_API_KEY}`,
                'Content-Type': 'application/json',
                'Content-Length': Buffer.byteLength(postData)
            }
        };

        const req = https.request(options, (res) => {
            let data = '';
            res.on('data', (chunk) => { data += chunk; });
            res.on('end', () => {
                try {
                    const response = JSON.parse(data);
                    if (response.choices && response.choices[0]) {
                        let text = response.choices[0].message.content;
                        // Extract JSON from markdown code blocks
                        const jsonMatch = text.match(/```(?:json)?\s*(\{[\s\S]*?\})\s*```/);
                        if (jsonMatch) {
                            text = jsonMatch[1];
                        }
                        resolve(text);
                    } else if (response.error) {
                        reject(new Error(response.error.message || 'OpenAI API error'));
                    } else {
                        reject(new Error('No response from OpenAI'));
                    }
                } catch (error) {
                    reject(error);
                }
            });
        });

        req.on('error', reject);
        req.write(postData);
        req.end();
    });
}

async function translateBatch(translations, targetLang) {
    const entries = Object.entries(translations);
    const batchSize = 25; // Smaller batches for token limits
    const results = {};

    console.log(`  [${targetLang}] Traduzindo ${entries.length} chaves em lotes de ${batchSize}...`);

    for (let i = 0; i < entries.length; i += batchSize) {
        const batch = entries.slice(i, i + batchSize);
        const batchNum = Math.floor(i / batchSize) + 1;
        const totalBatches = Math.ceil(entries.length / batchSize);

        process.stdout.write(`  [${targetLang}] Lote ${batchNum}/${totalBatches}... `);

        const prompt = `Translate the following i18n key-value pairs from Portuguese (Brazil) to ${languageNames[targetLang]}.

CRITICAL RULES:
1. Preserve ALL placeholders like {count}, {name}, {date}, etc.
2. Preserve HTML tags if present
3. Keep technical terms in English when appropriate (API, Dashboard, Email, etc.)
4. Maintain the same formality level
5. Return ONLY a valid JSON object with the same keys and translated values
6. DO NOT add explanations, comments, or extra text
7. For medical/clinical terms, use standard terminology in the target language

Input (Portuguese):
${JSON.stringify(Object.fromEntries(batch), null, 2)}

Output (${languageNames[targetLang]} - JSON only):`;

        try {
            const response = await callOpenAI(prompt);
            const translated = JSON.parse(response);
            Object.assign(results, translated);
            console.log('✓');

            // Rate limiting
            await new Promise(resolve => setTimeout(resolve, 1000));

        } catch (error) {
            console.log(`✗ (${error.message})`);
            // Fallback: keep original
            for (const [key, value] of batch) {
                results[key] = value;
            }
            await new Promise(resolve => setTimeout(resolve, 2000));
        }
    }

    return results;
}

async function main() {
    console.log('🤖 [ai-translate] Iniciando tradução automática via OpenAI...\n');

    const sourceFile = path.join(messagesDir, `${sourceLocale}.ts`);
    if (!fs.existsSync(sourceFile)) {
        console.error(`[ai-translate] Arquivo fonte ${sourceLocale} não encontrado.`);
        process.exit(1);
    }

    console.log(`📖 [ai-translate] Carregando fonte: ${sourceLocale}`);
    const sourceObj = loadTsModule(sourceFile);
    const sourceFlat = flattenObject(sourceObj);

    console.log(`📊 [ai-translate] Encontradas ${Object.keys(sourceFlat).length} chaves em ${sourceLocale}\n`);

    for (const targetLang of targetLocales) {
        console.log(`\n🌍 [ai-translate] Processando ${targetLang} (${languageNames[targetLang]})...`);

        const targetFile = path.join(messagesDir, `${targetLang}.ts`);

        // Translate all keys
        const translated = await translateBatch(sourceFlat, targetLang);
        const unflattened = unflattenObject(translated);

        // Generate TypeScript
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

        fs.writeFileSync(targetFile, tsContent, 'utf8');
        console.log(`  ✅ [${targetLang}] Traduzido e salvo!`);
    }

    console.log('\n🎉 [ai-translate] Tradução completa!');
    console.log('🔍 [ai-translate] Execute: node scripts/check-messages-translations.js');
}

main().catch(error => {
    console.error('\n❌ [ai-translate] Erro fatal:', error.message);
    process.exit(1);
});
