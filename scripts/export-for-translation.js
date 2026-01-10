#!/usr/bin/env node
/**
 * Export i18n keys for external translation
 * Creates JSON files that can be translated manually or via external services
 */

const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const vm = require('node:vm');

const messagesDir = path.resolve(__dirname, '../resources/js/i18n/messages');
const outputDir = path.resolve(__dirname, '../tmp/translations');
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

function main() {
    console.log('📤 [export] Exportando chaves para tradução...\n');

    // Create output directory
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    // Load source
    const sourceFile = path.join(messagesDir, `${sourceLocale}.ts`);
    const sourceObj = loadTsModule(sourceFile);
    const sourceFlat = flattenObject(sourceObj);

    console.log(`📖 [export] Carregadas ${Object.keys(sourceFlat).length} chaves de ${sourceLocale}\n`);

    // Export for each target language
    for (const targetLang of targetLocales) {
        const outputFile = path.join(outputDir, `${targetLang}.json`);

        const exportData = {
            sourceLanguage: 'pt-BR',
            targetLanguage: targetLang,
            totalKeys: Object.keys(sourceFlat).length,
            instructions: [
                'Traduza os valores do campo "source" para o idioma alvo',
                'Preserve placeholders como {count}, {name}, {date}',
                'Preserve tags HTML se presentes',
                'Mantenha termos técnicos em inglês quando apropriado',
                'Coloque a tradução no campo "translation"'
            ],
            translations: Object.entries(sourceFlat).map(([key, value]) => ({
                key,
                source: value,
                translation: '' // To be filled
            }))
        };

        fs.writeFileSync(outputFile, JSON.stringify(exportData, null, 2), 'utf8');
        console.log(`✓ Exportado: ${targetLang}.json (${Object.keys(sourceFlat).length} chaves)`);
    }

    console.log(`\n✅ [export] Arquivos exportados para: ${outputDir}`);
    console.log('\n📋 Próximos passos:');
    console.log('1. Abra os arquivos JSON em tmp/translations/');
    console.log('2. Preencha o campo "translation" de cada entrada');
    console.log('3. Execute: node scripts/import-translations.js');
}

main();
