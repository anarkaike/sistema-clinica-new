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
const baseLocale = 'en-US.ts';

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

function flattenStrings(node, prefix = []) {
    const entries = [];
    if (!node || typeof node !== 'object' || Array.isArray(node)) {
        return entries;
    }
    for (const [key, value] of Object.entries(node)) {
        const nextPath = prefix.concat(key);
        if (typeof value === 'string') {
            entries.push({ key: nextPath.join('.'), value });
        } else if (value && typeof value === 'object' && !Array.isArray(value)) {
            entries.push(...flattenStrings(value, nextPath));
        }
    }
    return entries;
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
    if (!files.includes(baseLocale)) {
        console.error(`[i18n-check] Base locale "${baseLocale}" not found in ${messagesDir}`);
        process.exit(1);
    }

    const baseObject = loadTsObject(path.join(messagesDir, baseLocale));
    const baseEntries = flattenStrings(baseObject);
    const baseMap = new Map(baseEntries.map((entry) => [entry.key, entry.value]));

    const report = {};

    for (const file of files) {
        if (file === baseLocale) continue;
        const localeId = file.replace(/\.ts$/, '');
        const localeObject = loadTsObject(path.join(messagesDir, file));
        const missing = [];
        const untranslated = [];

        for (const [key, baseValue] of baseMap.entries()) {
            const localeValue = getValue(localeObject, key.split('.'));
            if (typeof localeValue !== 'string') {
                missing.push(key);
                continue;
            }
            if (
                hasLetters(baseValue) &&
                localeValue.trim() === baseValue.trim()
            ) {
                untranslated.push(key);
            }
        }

        if (missing.length || untranslated.length) {
            report[localeId] = {
                missingCount: missing.length,
                untranslatedCount: untranslated.length,
                missing,
                untranslated,
            };
        }
    }

    if (Object.keys(report).length === 0) {
        console.log('[i18n-check] All locales match the base strings 🎉');
        return;
    }

    console.log('[i18n-check] Discrepancies found:');
    for (const [locale, stats] of Object.entries(report)) {
        console.log(
            `  - ${locale}: ${stats.missingCount} missing, ${stats.untranslatedCount} untranslated`,
        );
    }

    const outputPath = path.resolve(messagesDir, 'missing-translations-report.json');
    fs.writeFileSync(outputPath, JSON.stringify(report, null, 2));
    console.log(`[i18n-check] Detailed report written to ${path.relative(process.cwd(), outputPath)}`);
}

main();
