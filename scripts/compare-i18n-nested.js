#!/usr/bin/env node

/**
 * Script avançado para comparar chaves de tradução entre idiomas
 * Analisa estrutura aninhada completa usando análise de AST
 */

const fs = require('fs');
const path = require('path');

const messagesDir = path.join(__dirname, '../resources/js/i18n/messages');
const referenceFile = 'pt-BR.ts';
const targetFiles = ['en-US.ts', 'de-DE.ts', 'ja-JP.ts'];

/**
 * Extrai todas as chaves aninhadas de um arquivo de tradução
 * Retorna um Set de chaves no formato 'module.submodule.key'
 */
function extractNestedKeys(filePath) {
    const content = fs.readFileSync(filePath, 'utf-8');
    const keys = new Set();

    // Remove comentários e imports
    let cleanContent = content
        .replace(/\/\*[\s\S]*?\*\/|\/\/.*/g, '')
        .replace(/import\s+.*?;/g, '');

    // Encontra o objeto principal (const ptBR: MessageSchema = { ... })
    const mainObjMatch = cleanContent.match(/const\s+\w+:\s*\w+\s*=\s*(\{[\s\S]*\});?\s*export/);

    if (!mainObjMatch) {
        console.error(`❌ Não foi possível encontrar o objeto principal em ${filePath}`);
        return keys;
    }

    const objContent = mainObjMatch[1];

    // Função recursiva para extrair chaves
    function extractKeys(obj, prefix = '') {
        let depth = 0;
        let currentKey = '';
        let inString = false;
        let stringChar = '';
        let i = 0;

        while (i < obj.length) {
            const char = obj[i];
            const nextChar = obj[i + 1];

            // Detecta strings
            if ((char === '"' || char === "'") && obj[i - 1] !== '\\') {
                if (!inString) {
                    inString = true;
                    stringChar = char;
                } else if (char === stringChar) {
                    inString = false;
                }
            }

            // Ignora conteúdo dentro de strings
            if (inString) {
                i++;
                continue;
            }

            // Detecta chaves de objeto
            if (char === '{') {
                depth++;
            } else if (char === '}') {
                depth--;
            }

            // Detecta chave: valor
            if (char === ':' && depth === 1) {
                // Extrai a chave antes do ':'
                let keyStart = i - 1;
                while (keyStart >= 0 && /\s/.test(obj[keyStart])) keyStart--;

                let keyEnd = keyStart;
                let keyQuote = obj[keyEnd];

                if (keyQuote === '"' || keyQuote === "'") {
                    keyStart = keyEnd - 1;
                    while (keyStart >= 0 && obj[keyStart] !== keyQuote) keyStart--;
                    currentKey = obj.substring(keyStart + 1, keyEnd);
                } else {
                    while (keyStart >= 0 && /[\w$]/.test(obj[keyStart])) keyStart--;
                    currentKey = obj.substring(keyStart + 1, keyEnd + 1);
                }

                // Verifica se o valor é um objeto ou string
                let valueStart = i + 1;
                while (valueStart < obj.length && /\s/.test(obj[valueStart])) valueStart++;

                const fullKey = prefix ? `${prefix}.${currentKey}` : currentKey;

                if (obj[valueStart] === '{') {
                    // É um objeto aninhado - extrair recursivamente
                    let objDepth = 1;
                    let objEnd = valueStart + 1;
                    let inObjString = false;
                    let objStringChar = '';

                    while (objEnd < obj.length && objDepth > 0) {
                        const c = obj[objEnd];

                        if ((c === '"' || c === "'") && obj[objEnd - 1] !== '\\') {
                            if (!inObjString) {
                                inObjString = true;
                                objStringChar = c;
                            } else if (c === objStringChar) {
                                inObjString = false;
                            }
                        }

                        if (!inObjString) {
                            if (c === '{') objDepth++;
                            if (c === '}') objDepth--;
                        }

                        objEnd++;
                    }

                    const nestedObj = obj.substring(valueStart, objEnd);
                    extractKeys(nestedObj, fullKey);
                } else if (obj[valueStart] === '[') {
                    // É um array - adicionar a chave
                    keys.add(fullKey);
                } else {
                    // É um valor primitivo - adicionar a chave
                    keys.add(fullKey);
                }
            }

            i++;
        }
    }

    extractKeys(objContent);

    return keys;
}

// Main
console.log('🔍 Analisando estrutura aninhada de traduções...\n');

const referencePath = path.join(messagesDir, referenceFile);
const referenceKeys = extractNestedKeys(referencePath);

console.log(`📚 Referência (${referenceFile}): ${referenceKeys.size} chaves\n`);

// Salvar chaves de referência para debug
const refKeysArray = Array.from(referenceKeys).sort();
fs.writeFileSync(
    path.join(__dirname, '../storage/app/private/reports/pt-BR-keys.txt'),
    refKeysArray.join('\n')
);

const results = {};

for (const targetFile of targetFiles) {
    const targetPath = path.join(messagesDir, targetFile);

    if (!fs.existsSync(targetPath)) {
        console.log(`⚠️  ${targetFile}: Arquivo não encontrado\n`);
        continue;
    }

    const targetKeys = extractNestedKeys(targetPath);
    const missing = refKeysArray.filter(k => !targetKeys.has(k));
    const extra = Array.from(targetKeys).filter(k => !referenceKeys.has(k)).sort();

    results[targetFile] = { total: targetKeys.size, missing, extra };

    console.log(`📄 ${targetFile}: ${targetKeys.size} chaves`);

    if (missing.length > 0) {
        console.log(`   ❌ Faltam ${missing.length} chaves`);

        // Salvar chaves faltantes em arquivo
        const missingFile = path.join(__dirname, `../storage/app/private/reports/missing-keys-${targetFile.replace('.ts', '')}.txt`);
        fs.writeFileSync(missingFile, missing.join('\n'));
        console.log(`   📝 Lista completa salva em: ${missingFile}`);
    }

    if (extra.length > 0) {
        console.log(`   ⚠️  ${extra.length} chaves extras (não existem em pt-BR)`);
        if (extra.length <= 10) {
            extra.forEach(k => console.log(`      + ${k}`));
        }
    }

    if (missing.length === 0 && extra.length === 0) {
        console.log(`   ✅ Todas as chaves presentes!`);
    }

    console.log('');
}

// Resumo
console.log('\n📊 Resumo:');
console.log('─'.repeat(80));

for (const [file, data] of Object.entries(results)) {
    const status = data.missing.length === 0 && data.extra.length === 0 ? '✅' : '❌';
    const pct = ((data.total / referenceKeys.size) * 100).toFixed(1);
    console.log(`${status} ${file.padEnd(15)} | ${data.total}/${referenceKeys.size} (${pct}%) | Faltam: ${data.missing.length} | Extras: ${data.extra.length}`);
}

// Salvar relatório detalhado
const report = {
    timestamp: new Date().toISOString(),
    reference: { file: referenceFile, keys: referenceKeys.size },
    comparisons: results
};

const reportPath = path.join(__dirname, '../storage/app/private/reports/i18n-nested-comparison.json');
fs.writeFileSync(reportPath, JSON.stringify(report, null, 2));

console.log(`\n💾 Relatório detalhado salvo em: ${reportPath}`);
console.log(`📝 Chaves de referência salvas em: storage/app/private/reports/pt-BR-keys.txt`);
