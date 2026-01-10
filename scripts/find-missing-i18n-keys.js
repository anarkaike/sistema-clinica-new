#!/usr/bin/env node
/**
 * Find all i18n keys used in code and check if they exist in translation files
 * This script scans Vue files for t('key') usage and validates against locale files
 */

const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const vm = require('node:vm');

const messagesDir = path.resolve(__dirname, '../resources/js/i18n/messages');
const sourceDir = path.resolve(__dirname, '../resources/js');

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

function findI18nKeysInFile(filePath) {
    const content = fs.readFileSync(filePath, 'utf8');
    const keys = new Set();

    // Pattern 1: t('key') or t("key")
    const pattern1 = /\bt\s*\(\s*['"]([^'"]+)['"]\s*\)/g;
    let match;
    while ((match = pattern1.exec(content)) !== null) {
        keys.add(match[1]);
    }

    // Pattern 2: $t('key') or $t("key")
    const pattern2 = /\$t\s*\(\s*['"]([^'"]+)['"]\s*\)/g;
    while ((match = pattern2.exec(content)) !== null) {
        keys.add(match[1]);
    }

    // Pattern 3: :title="t('key')" or similar props
    const pattern3 = /:\w+\s*=\s*"t\s*\(\s*'([^']+)'\s*\)"/g;
    while ((match = pattern3.exec(content)) !== null) {
        keys.add(match[1]);
    }

    return Array.from(keys);
}

function scanDirectory(dir, extensions = ['.vue', '.ts', '.tsx', '.js']) {
    const results = [];

    function scan(currentDir) {
        const entries = fs.readdirSync(currentDir, { withFileTypes: true });

        for (const entry of entries) {
            const fullPath = path.join(currentDir, entry.name);

            if (entry.isDirectory()) {
                // Skip node_modules and other irrelevant directories
                if (!['node_modules', '.git', 'dist', 'build'].includes(entry.name)) {
                    scan(fullPath);
                }
            } else if (entry.isFile()) {
                const ext = path.extname(entry.name);
                if (extensions.includes(ext)) {
                    const keys = findI18nKeysInFile(fullPath);
                    if (keys.length > 0) {
                        results.push({
                            file: path.relative(sourceDir, fullPath),
                            keys
                        });
                    }
                }
            }
        }
    }

    scan(dir);
    return results;
}

function main() {
    console.log('🔍 [find-missing] Escaneando código em busca de chaves i18n...\n');

    // Load pt-BR as reference
    const ptBRFile = path.join(messagesDir, 'pt-BR.ts');
    const ptBRObj = loadTsModule(ptBRFile);
    const availableKeys = new Set(Object.keys(flattenObject(ptBRObj)));

    console.log(`📚 Chaves disponíveis em pt-BR: ${availableKeys.size}\n`);

    // Scan all source files
    console.log('🔎 Escaneando arquivos Vue/TS/JS...');
    const scanResults = scanDirectory(sourceDir);

    // Collect all used keys
    const usedKeys = new Set();
    const keyUsage = new Map();

    for (const result of scanResults) {
        for (const key of result.keys) {
            usedKeys.add(key);
            if (!keyUsage.has(key)) {
                keyUsage.set(key, []);
            }
            keyUsage.get(key).push(result.file);
        }
    }

    console.log(`📊 Chaves usadas no código: ${usedKeys.size}\n`);

    // Find missing keys
    const missingKeys = [];
    for (const key of usedKeys) {
        if (!availableKeys.has(key)) {
            missingKeys.push({
                key,
                usedIn: keyUsage.get(key)
            });
        }
    }

    if (missingKeys.length === 0) {
        console.log('✅ Todas as chaves usadas no código existem nos arquivos de tradução!\n');
        return;
    }

    console.log(`⚠️  Encontradas ${missingKeys.length} chaves faltando:\n`);

    for (const { key, usedIn } of missingKeys) {
        console.log(`❌ ${key}`);
        console.log(`   Usado em: ${usedIn.slice(0, 3).join(', ')}${usedIn.length > 3 ? ` (+${usedIn.length - 3} mais)` : ''}`);
    }

    // Save report
    const reportPath = path.resolve(__dirname, '../tmp/missing-i18n-keys.json');
    const reportDir = path.dirname(reportPath);
    if (!fs.existsSync(reportDir)) {
        fs.mkdirSync(reportDir, { recursive: true });
    }

    fs.writeFileSync(reportPath, JSON.stringify(missingKeys, null, 2), 'utf8');
    console.log(`\n📄 Relatório salvo em: ${path.relative(process.cwd(), reportPath)}`);
}

main();
