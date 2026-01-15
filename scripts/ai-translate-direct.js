#!/usr/bin/env node
/**
 * AI-powered translation using Gemini API directly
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

// Use environment variable for API key
const GEMINI_API_KEY = process.env.AI_GEMINI_API_KEY || '';

if (!GEMINI_API_KEY) {
    console.error('[ai-translate] ❌ Gemini API key not found in environment');
    console.error('[ai-translate] Please set AI_GEMINI_API_KEY environment variable');
    console.error('[ai-translate] Example: export AI_GEMINI_API_KEY=your_api_key_here');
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

async function callGeminiAPI(prompt) {
    return new Promise((resolve, reject) => {
        const postData = JSON.stringify({
            contents: [{
                parts: [{ text: prompt }]
            }],
            generationConfig: {
                temperature: 0.3,
                maxOutputTokens: 8000,
            }
        });

        const options = {
            hostname: 'generativelanguage.googleapis.com',
            path: `/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
            method: 'POST',
            headers: {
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
                    if (response.candidates && response.candidates[0]) {
                        let text = response.candidates[0].content.parts[0].text;
                        // Extract JSON from markdown code blocks
                        const jsonMatch = text.match(/```(?:json)?\s*(\{[\s\S]*?\})\s*```/);
                        if (jsonMatch) {
                            text = jsonMatch[1];
                        }
                        resolve(text);
                    } else {
                        reject(new Error('No response from Gemini'));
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
    const batchSize = 30; // Smaller batches for better accuracy
    const results = {};

    console.log(`  [${targetLang}] Traduzindo ${entries.length} chaves em lotes de ${batchSize}...`);

    for (let i = 0; i < entries.length; i += batchSize) {
        const batch = entries.slice(i, i + batchSize);
        const batchNum = Math.floor(i / batchSize) + 1;
        const totalBatches = Math.ceil(entries.length / batchSize);

        process.stdout.write(`  [${targetLang}] Lote ${batchNum}/${totalBatches}... `);

        const prompt = `Você é um tradutor profissional especializado em interfaces de software médico/clínico.

TAREFA: Traduza as seguintes chaves i18n do Português (Brasil) para ${languageNames[targetLang]}.

REGRAS CRÍTICAS:
1. Preserve TODOS os placeholders como {count}, {name}, {date}, etc.
2. Preserve tags HTML se presentes
3. Mantenha termos técnicos em inglês quando apropriado (API, Dashboard, Email, etc.)
4. Mantenha o mesmo nível de formalidade
5. Retorne APENAS um objeto JSON válido com as mesmas chaves e valores traduzidos
6. NÃO adicione explicações, comentários ou texto extra
7. Para termos médicos/clínicos, use a terminologia padrão do idioma alvo

Entrada (Português):
${JSON.stringify(Object.fromEntries(batch), null, 2)}

Saída (${languageNames[targetLang]} - APENAS JSON):`;

        try {
            const response = await callGeminiAPI(prompt);
            const translated = JSON.parse(response);
            Object.assign(results, translated);
            console.log('✓');

            // Rate limiting
            await new Promise(resolve => setTimeout(resolve, 1500));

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
    console.log('🤖 [ai-translate] Iniciando tradução automática via Gemini AI...\n');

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
