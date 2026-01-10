#!/usr/bin/env node
/**
 * Prepare translation prompts for AI (Cascade/Windsurf)
 * Generates markdown files with translation tasks
 */

const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const vm = require('node:vm');

const messagesDir = path.resolve(__dirname, '../resources/js/i18n/messages');
const outputDir = path.resolve(__dirname, '../tmp/ai-prompts');
const sourceLocale = 'pt-BR';
const targetLocales = ['en-US', 'es-ES', 'de-DE', 'fr-FR', 'it-IT', 'ja-JP', 'zh-CN'];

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

function chunkArray(array, size) {
    const chunks = [];
    for (let i = 0; i < array.length; i += size) {
        chunks.push(array.slice(i, i + size));
    }
    return chunks;
}

function main() {
    console.log('🤖 [prepare-prompts] Preparando prompts para tradução via IA...\n');

    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    // Load source
    const sourceFile = path.join(messagesDir, `${sourceLocale}.ts`);
    const sourceObj = loadTsModule(sourceFile);
    const sourceFlat = flattenObject(sourceObj);
    const entries = Object.entries(sourceFlat);

    console.log(`📖 Carregadas ${entries.length} chaves de ${sourceLocale}\n`);

    // Split into chunks of 100 keys each
    const chunks = chunkArray(entries, 100);

    for (const targetLang of targetLocales) {
        console.log(`🌍 Preparando ${targetLang} (${languageNames[targetLang]})...`);

        const langDir = path.join(outputDir, targetLang);
        if (!fs.existsSync(langDir)) {
            fs.mkdirSync(langDir, { recursive: true });
        }

        chunks.forEach((chunk, index) => {
            const chunkNum = index + 1;
            const outputFile = path.join(langDir, `chunk-${String(chunkNum).padStart(3, '0')}.json`);

            const data = {
                sourceLanguage: 'pt-BR',
                targetLanguage: targetLang,
                targetLanguageName: languageNames[targetLang],
                chunkNumber: chunkNum,
                totalChunks: chunks.length,
                keysInChunk: chunk.length,
                translations: Object.fromEntries(chunk)
            };

            fs.writeFileSync(outputFile, JSON.stringify(data, null, 2), 'utf8');
        });

        // Create master prompt file
        const promptFile = path.join(langDir, 'TRANSLATE.md');
        const promptContent = `# Tradução Automática: ${targetLang} (${languageNames[targetLang]})

## Instruções

Este diretório contém ${chunks.length} arquivos JSON com chaves i18n para traduzir de Português (Brasil) para ${languageNames[targetLang]}.

### Para cada arquivo chunk-XXX.json:

1. Leia o arquivo
2. Traduza TODOS os valores do objeto \`translations\`
3. Salve o resultado em \`chunk-XXX-translated.json\`

### Regras de Tradução:

- ✅ Preserve TODOS os placeholders: \`{count}\`, \`{name}\`, \`{date}\`, etc.
- ✅ Preserve tags HTML se presentes
- ✅ Mantenha termos técnicos em inglês quando apropriado (API, Dashboard, Email)
- ✅ Use terminologia médica/clínica padrão do idioma alvo
- ✅ Mantenha o mesmo nível de formalidade
- ❌ NÃO altere as chaves (keys), apenas os valores (values)

### Formato de Saída:

\`\`\`json
{
  "sourceLanguage": "pt-BR",
  "targetLanguage": "${targetLang}",
  "targetLanguageName": "${languageNames[targetLang]}",
  "chunkNumber": 1,
  "totalChunks": ${chunks.length},
  "keysInChunk": 100,
  "translations": {
    "key1": "translated value 1",
    "key2": "translated value 2",
    ...
  }
}
\`\`\`

### Comando para aplicar traduções:

Após traduzir todos os chunks, execute:
\`\`\`bash
node scripts/apply-chunk-translations.js ${targetLang}
\`\`\`
`;

        fs.writeFileSync(promptFile, promptContent, 'utf8');
        console.log(`  ✓ ${chunks.length} chunks + TRANSLATE.md`);
    }

    console.log(`\n✅ Prompts preparados em: ${outputDir}`);
    console.log('\n📋 Próximos passos:');
    console.log('1. Para cada idioma, abra o arquivo TRANSLATE.md');
    console.log('2. Siga as instruções para traduzir os chunks');
    console.log('3. Execute: node scripts/apply-chunk-translations.js <locale>');
}

main();
