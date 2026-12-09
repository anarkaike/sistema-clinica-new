#!/usr/bin/env node

/**
 * Script para comparar chaves de tradução entre idiomas
 * Identifica chaves faltantes em cada arquivo comparado com pt-BR (referência)
 */

const fs = require('fs');
const path = require('path');

const messagesDir = path.join(__dirname, '../resources/js/i18n/messages');
const referenceFile = 'pt-BR.ts';
const targetFiles = ['en-US.ts', 'de-DE.ts', 'ja-JP.ts', 'es-ES.ts', 'fr-FR.ts', 'it-IT.ts', 'zh-CN.ts'];

/**
 * Extrai todas as chaves de um arquivo de tradução
 * Suporta chaves aninhadas como 'module.submodule.key'
 */
function extractKeys(filePath) {
    const content = fs.readFileSync(filePath, 'utf-8');
    const keys = new Set();

    // Remove comentários
    const cleanContent = content.replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, '');

    // Regex para capturar chaves (formato: 'key': 'value' ou "key": "value")
    const keyRegex = /['"]([^'"]+)['"]\s*:/g;
    let match;

    while ((match = keyRegex.exec(cleanContent)) !== null) {
        const key = match[1];
        // Ignora chaves de metadados do TypeScript
        if (!['default', 'export'].includes(key)) {
            keys.add(key);
        }
    }

    return keys;
}

/**
 * Compara chaves entre referência e target
 */
function compareKeys(referenceKeys, targetKeys, targetName) {
    const missing = [...referenceKeys].filter(k => !targetKeys.has(k));
    const extra = [...targetKeys].filter(k => !referenceKeys.has(k));

    return { missing, extra };
}

// Main
console.log('🔍 Comparando chaves de tradução...\n');

const referencePath = path.join(messagesDir, referenceFile);
const referenceKeys = extractKeys(referencePath);

console.log(`📚 Referência (${referenceFile}): ${referenceKeys.size} chaves\n`);

const results = {};

for (const targetFile of targetFiles) {
    const targetPath = path.join(messagesDir, targetFile);

    if (!fs.existsSync(targetPath)) {
        console.log(`⚠️  ${targetFile}: Arquivo não encontrado\n`);
        continue;
    }

    const targetKeys = extractKeys(targetPath);
    const { missing, extra } = compareKeys(referenceKeys, targetKeys, targetFile);

    results[targetFile] = { total: targetKeys.size, missing, extra };

    console.log(`📄 ${targetFile}: ${targetKeys.size} chaves`);

    if (missing.length > 0) {
        console.log(`   ❌ Faltam ${missing.length} chaves:`);
        missing.slice(0, 10).forEach(k => console.log(`      - ${k}`));
        if (missing.length > 10) {
            console.log(`      ... e mais ${missing.length - 10} chaves`);
        }
    }

    if (extra.length > 0) {
        console.log(`   ⚠️  ${extra.length} chaves extras (não existem em pt-BR):`);
        extra.slice(0, 5).forEach(k => console.log(`      + ${k}`));
        if (extra.length > 5) {
            console.log(`      ... e mais ${extra.length - 5} chaves`);
        }
    }

    if (missing.length === 0 && extra.length === 0) {
        console.log(`   ✅ Todas as chaves presentes!`);
    }

    console.log('');
}

// Resumo
console.log('\n📊 Resumo:');
console.log('─'.repeat(60));

for (const [file, data] of Object.entries(results)) {
    const status = data.missing.length === 0 && data.extra.length === 0 ? '✅' : '❌';
    console.log(`${status} ${file.padEnd(15)} | Total: ${data.total} | Faltam: ${data.missing.length} | Extras: ${data.extra.length}`);
}

// Salvar relatório detalhado
const report = {
    timestamp: new Date().toISOString(),
    reference: { file: referenceFile, keys: referenceKeys.size },
    comparisons: results
};

const reportPath = path.join(__dirname, '../storage/app/private/reports/i18n-comparison-report.json');
fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));

console.log(`\n💾 Relatório detalhado salvo em: ${reportPath}`);
