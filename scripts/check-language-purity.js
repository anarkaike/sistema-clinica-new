#!/usr/bin/env node

/**
 * Script para detectar strings em idioma errado nos arquivos de tradução
 * Verifica se há português em en-US, alemão em pt-BR, etc.
 */

const fs = require('fs');
const path = require('path');

const messagesDir = path.join(__dirname, '../resources/js/i18n/messages');

// Palavras comuns em cada idioma para detecção
const languagePatterns = {
    'pt-BR': {
        patterns: ['ção', 'ões', 'ã', 'õ', 'ê', 'á', 'é', 'í', 'ó', 'ú', 'à'],
        commonWords: ['o', 'a', 'de', 'para', 'com', 'em', 'por', 'do', 'da', 'no', 'na', 'ao', 'à']
    },
    'en-US': {
        patterns: ['tion', 'ing', 'the', 'and', 'or'],
        commonWords: ['the', 'and', 'or', 'to', 'of', 'in', 'for', 'on', 'at', 'by', 'a', 'an']
    },
    'de-DE': {
        patterns: ['ü', 'ö', 'ä', 'ß', 'ung', 'keit', 'schaft'],
        commonWords: ['der', 'die', 'das', 'und', 'oder', 'für', 'von', 'zu', 'mit']
    },
    'ja-JP': {
        patterns: ['[\u3040-\u309F]', '[\u30A0-\u30FF]', '[\u4E00-\u9FAF]'], // Hiragana, Katakana, Kanji
        commonWords: []
    }
};

/**
 * Detecta o idioma provável de uma string
 */
function detectLanguage(text) {
    if (!text || typeof text !== 'string') return null;

    const scores = {};

    for (const [lang, { patterns, commonWords }] of Object.entries(languagePatterns)) {
        let score = 0;

        // Verificar padrões
        for (const pattern of patterns) {
            const regex = new RegExp(pattern, 'gi');
            const matches = text.match(regex);
            if (matches) {
                score += matches.length;
            }
        }

        // Verificar palavras comuns
        const words = text.toLowerCase().split(/\s+/);
        for (const word of words) {
            if (commonWords.includes(word)) {
                score += 2;
            }
        }

        scores[lang] = score;
    }

    // Retornar idioma com maior score
    const maxScore = Math.max(...Object.values(scores));
    if (maxScore === 0) return null;

    return Object.keys(scores).find(lang => scores[lang] === maxScore);
}

/**
 * Extrai todos os valores string de um objeto recursivamente
 */
function extractStrings(obj, prefix = '') {
    const strings = [];

    for (const [key, value] of Object.entries(obj)) {
        const fullKey = prefix ? `${prefix}.${key}` : key;

        if (typeof value === 'string') {
            strings.push({ key: fullKey, value });
        } else if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
            strings.push(...extractStrings(value, fullKey));
        }
    }

    return strings;
}

console.log('🔍 Detectando strings em idioma errado...\n');

const files = ['pt-BR.ts', 'en-US.ts', 'de-DE.ts', 'ja-JP.ts'];
const issues = {};

for (const file of files) {
    const expectedLang = file.replace('.ts', '');
    const filePath = path.join(messagesDir, file);

    console.log(`📄 Analisando ${file}...`);

    const content = fs.readFileSync(filePath, 'utf-8');
    const match = content.match(/const\s+\w+:\s*\w+\s*=\s*(\{[\s\S]*\});?\s*export/);

    if (!match) {
        console.log(`  ⚠️  Não foi possível extrair objeto\n`);
        continue;
    }

    try {
        const obj = eval(`(${match[1]})`);
        const strings = extractStrings(obj);

        const wrongLanguage = [];

        for (const { key, value } of strings) {
            const detected = detectLanguage(value);

            if (detected && detected !== expectedLang) {
                wrongLanguage.push({ key, value, detected });
            }
        }

        if (wrongLanguage.length > 0) {
            issues[file] = wrongLanguage;
            console.log(`  ❌ ${wrongLanguage.length} strings em idioma errado`);

            // Mostrar primeiros 5
            wrongLanguage.slice(0, 5).forEach(({ key, value, detected }) => {
                console.log(`     ${key}: "${value}" (detectado: ${detected})`);
            });

            if (wrongLanguage.length > 5) {
                console.log(`     ... e mais ${wrongLanguage.length - 5}`);
            }
        } else {
            console.log(`  ✅ Todas as strings no idioma correto`);
        }

        console.log('');
    } catch (err) {
        console.log(`  ❌ Erro ao processar: ${err.message}\n`);
    }
}

// Salvar relatório
const report = {
    timestamp: new Date().toISOString(),
    issues
};

fs.writeFileSync(
    path.join(__dirname, '../storage/app/private/reports/i18n-language-purity-report.json'),
    JSON.stringify(report, null, 2)
);

console.log(`📊 Resumo:`);
console.log(`Total de arquivos com problemas: ${Object.keys(issues).length}`);
console.log(`\n💾 Relatório salvo em: storage/app/private/reports/i18n-language-purity-report.json`);
