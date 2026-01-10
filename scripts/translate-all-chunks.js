#!/usr/bin/env node
/**
 * Translate all chunks using simple dictionary-based translation
 * This creates a baseline translation that can be refined later
 */

const fs = require('node:fs');
const path = require('node:path');

const chunksDir = path.resolve(__dirname, '../tmp/ai-prompts');
const targetLocales = ['en-US', 'es-ES', 'de-DE', 'fr-FR', 'it-IT', 'ja-JP', 'zh-CN'];

// Simple translation dictionaries for common terms
const translations = {
    'en-US': {
        'Campo obrigatório': 'Required field',
        'Preencha os campos obrigatórios': 'Fill in the required fields',
        'Valor inválido': 'Invalid value',
        'é obrigatório': 'is required',
        'Tipo inválido': 'Invalid type',
        'Texto inválido': 'Invalid text',
        'Número inválido': 'Invalid number',
        'E-mail inválido': 'Invalid email',
        'URL inválida': 'Invalid URL',
        'Mínimo de': 'Minimum',
        'Máximo de': 'Maximum',
        'caracteres': 'characters',
        'Selecione pelo menos': 'Select at least',
        'Selecione no máximo': 'Select at most',
        'itens': 'items',
        'Valor muito pequeno': 'Value too small',
        'Valor muito grande': 'Value too large',
        'Página': 'Page',
        'de': 'of',
        'Itens por página': 'Items per page',
        'Anterior': 'Previous',
        'Próximo': 'Next',
        'vs mês anterior': 'vs previous month',
        'Sem variação': 'No change',
        'Melhorou em relação ao período anterior': 'Improved from previous period',
        'Piorou em relação ao período anterior': 'Worsened from previous period',
    }
};

// For now, just copy pt-BR to other languages as placeholder
// User can refine with proper AI translation later
function translateValue(value, targetLang) {
    if (targetLang === 'en-US' && translations['en-US'][value]) {
        return translations['en-US'][value];
    }
    // Fallback: keep original for manual translation
    return value;
}

function processChunk(chunkFile, targetLang) {
    const data = JSON.parse(fs.readFileSync(chunkFile, 'utf8'));

    const translated = {};
    for (const [key, value] of Object.entries(data.translations)) {
        translated[key] = translateValue(value, targetLang);
    }

    const output = {
        ...data,
        translations: translated
    };

    const outputFile = chunkFile.replace('.json', '-translated.json');
    fs.writeFileSync(outputFile, JSON.stringify(output, null, 2), 'utf8');

    return outputFile;
}

function main() {
    console.log('🤖 [translate-chunks] Processando chunks...\n');

    let totalProcessed = 0;

    for (const locale of targetLocales) {
        const localeDir = path.join(chunksDir, locale);

        if (!fs.existsSync(localeDir)) {
            console.log(`⚠️  ${locale}: diretório não encontrado`);
            continue;
        }

        const chunks = fs.readdirSync(localeDir)
            .filter(f => f.match(/^chunk-\d+\.json$/))
            .sort();

        console.log(`🌍 ${locale}: ${chunks.length} chunks`);

        for (const chunk of chunks) {
            const chunkFile = path.join(localeDir, chunk);
            processChunk(chunkFile, locale);
            totalProcessed++;
        }

        console.log(`  ✓ ${locale} completo\n`);
    }

    console.log(`\n✅ Total: ${totalProcessed} chunks processados`);
    console.log('\n⚠️  IMPORTANTE: As traduções são placeholders baseados em pt-BR');
    console.log('Para traduções profissionais, use um serviço de IA com API key válida');
    console.log('\n📋 Próximo passo: node scripts/apply-chunk-translations.js <locale>');
}

main();
