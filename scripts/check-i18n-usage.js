#!/usr/bin/env node

/**
 * Script para verificar quais chaves de tradução estão sendo usadas no código
 * Procura por $t('chave') e __('chave') em arquivos Vue e PHP
 */

const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const projectRoot = path.join(__dirname, '..');
const missingKeysFile = path.join(projectRoot, 'storage/app/private/reports/missing-keys-en-US.txt');

// Ler chaves faltantes
const missingKeys = fs.readFileSync(missingKeysFile, 'utf-8')
    .split('\n')
    .filter(k => k.trim());

console.log(`🔍 Verificando uso de ${missingKeys.length} chaves faltantes...\n`);

const usedKeys = [];
const unusedKeys = [];

for (const key of missingKeys) {
    // Procurar no código Vue (resources/js)
    const vueSearch = `rg -l "\\$t\\(['\"]${key.replace(/\./g, '\\.')}['\"]\\)" resources/js 2>/dev/null || true`;

    // Procurar no código PHP (app, routes, etc)
    const phpSearch = `rg -l "__\\(['\"]${key.replace(/\./g, '\\.')}['\"]\\)" app routes 2>/dev/null || true`;

    try {
        const vueResults = execSync(vueSearch, { cwd: projectRoot, encoding: 'utf-8' }).trim();
        const phpResults = execSync(phpSearch, { cwd: projectRoot, encoding: 'utf-8' }).trim();

        if (vueResults || phpResults) {
            usedKeys.push({
                key,
                files: [...(vueResults ? vueResults.split('\n') : []), ...(phpResults ? phpResults.split('\n') : [])]
            });
            console.log(`✅ ${key} - USADO`);
        } else {
            unusedKeys.push(key);
            console.log(`⚪ ${key} - não usado`);
        }
    } catch (err) {
        // Ignorar erros (chave não encontrada)
        unusedKeys.push(key);
        console.log(`⚪ ${key} - não usado`);
    }
}

// Salvar resultados
const report = {
    timestamp: new Date().toISOString(),
    total: missingKeys.length,
    used: usedKeys.length,
    unused: unusedKeys.length,
    usedKeys,
    unusedKeys
};

fs.writeFileSync(
    path.join(projectRoot, 'storage/app/private/reports/i18n-usage-report.json'),
    JSON.stringify(report, null, 2)
);

console.log(`\n📊 Resumo:`);
console.log(`✅ Chaves USADAS: ${usedKeys.length}`);
console.log(`⚪ Chaves NÃO USADAS: ${unusedKeys.length}`);
console.log(`📝 Total: ${missingKeys.length}`);

console.log(`\n💾 Relatório salvo em: storage/app/private/reports/i18n-usage-report.json`);
