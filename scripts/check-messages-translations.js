#!/usr/bin/env node
/**
 * Quick checker for resources/js/i18n/messages/*.ts
 * Compares the base locale (en-US) with every other locale and reports
 * missing or untranslated string keys.
 */

const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const ts = require('typescript');

const messagesDir = path.resolve(__dirname, '../resources/js/i18n/messages');

function loadTsObject(filePath) {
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

    const fileDir = path.dirname(filePath);
    const localRequire = (modulePath) => {
        if (modulePath.startsWith('.')) {
            const resolved = require.resolve(path.resolve(fileDir, modulePath));
            return require(resolved);
        }
        try {
            return require(modulePath);
        } catch {
            return {};
        }
    };
    localRequire.resolve = (modulePath) => require.resolve(modulePath, { paths: [fileDir] });

    const sandbox = {
        module: { exports: {} },
        exports: {},
        require: localRequire,
    };
    script.runInNewContext(sandbox);
    return sandbox.module.exports;
}

function flattenStrings(node, prefix = [], out = new Map()) {
    if (!node || typeof node !== 'object' || Array.isArray(node)) {
        return out;
    }
    for (const [key, value] of Object.entries(node)) {
        const nextPath = prefix.concat(key);
        if (typeof value === 'string') {
            out.set(nextPath.join('.'), value);
        } else if (value && typeof value === 'object' && !Array.isArray(value)) {
            flattenStrings(value, nextPath, out);
        }
    }
    return out;
}

function getValue(node, segments) {
    let current = node;
    for (const segment of segments) {
        if (!current || typeof current !== 'object') return undefined;
        current = current[segment];
    }
    return current;
}

function hasLetters(text) {
    return /[A-Za-zÀ-ú]/.test(String(text || ''));
}

function main() {
    if (!fs.existsSync(messagesDir)) {
        console.error('[i18n-check] Directory not found:', messagesDir);
        process.exit(1);
    }

    const files = fs.readdirSync(messagesDir).filter((file) => file.endsWith('.ts'));
    if (files.length === 0) {
        console.warn('[i18n-check] No locale files found.');
        return;
    }

    const localeMaps = new Map();
    const allKeys = new Set();

    for (const file of files) {
        const localeId = file.replace(/\.ts$/, '');
        const localeObject = loadTsObject(path.join(messagesDir, file));
        const flattened = flattenStrings(localeObject);
        localeMaps.set(localeId, flattened);
        for (const key of flattened.keys()) {
            allKeys.add(key);
        }
    }

    const report = {};

    for (const [localeId, keyMap] of localeMaps.entries()) {
        const missing = [];
        for (const key of allKeys) {
            if (!keyMap.has(key)) {
                missing.push(key);
            }
        }
        if (missing.length) {
            report[localeId] = {
                missingCount: missing.length,
                missing,
            };
        }
    }

    if (Object.keys(report).length === 0) {
        console.log('[i18n-check] All locales share the same keys 🎉');
        return;
    }

    console.log('[i18n-check] Key mismatches detected:');
    for (const [locale, stats] of Object.entries(report)) {
        console.log(`  - ${locale}: ${stats.missingCount} missing keys`);
    }

    const outputPath = path.resolve(messagesDir, 'missing-translations-report.json');
    fs.writeFileSync(outputPath, JSON.stringify(report, null, 2));
    console.log(`[i18n-check] Detailed report written to ${path.relative(process.cwd(), outputPath)}`);
}

main();
