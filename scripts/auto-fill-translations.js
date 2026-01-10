#!/usr/bin/env node
/**
 * Auto-fill missing i18n translations
 * Uses en-US as reference and fills missing keys in other locales
 * Marks auto-filled entries with // TODO: translate comment
 */

const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const vm = require('node:vm');

const messagesDir = path.resolve(__dirname, '../resources/js/i18n/messages');
const reportPath = path.resolve(messagesDir, 'missing-translations-report.json');
const referenceLocale = 'en-US';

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
    const sandbox = {
        module,
        exports: module.exports,
        require,
    };
    script.runInNewContext(sandbox);
    return module.exports && module.exports.default ? module.exports.default : module.exports;
}

function getValue(obj, keyPath) {
    const segments = keyPath.split('.');
    let current = obj;
    for (const segment of segments) {
        if (!current || typeof current !== 'object') return undefined;
        current = current[segment];
    }
    return current;
}

function setValueInSource(source, keyPath, value) {
    const segments = keyPath.split('.');
    const lines = source.split('\n');

    // Find where to insert the key
    let insertIndex = -1;
    let currentDepth = 0;
    let targetDepth = segments.length - 1;
    let foundParent = false;

    // Simple heuristic: find the parent object and insert before its closing brace
    const parentPath = segments.slice(0, -1).join('.');
    const lastKey = segments[segments.length - 1];

    // If no parent (top-level key), insert before final closing brace
    if (segments.length === 1) {
        for (let i = lines.length - 1; i >= 0; i--) {
            if (lines[i].trim() === '};' || lines[i].trim() === '}') {
                insertIndex = i;
                break;
            }
        }
    } else {
        // Find parent object
        const parentKey = segments[segments.length - 2];
        for (let i = 0; i < lines.length; i++) {
            const line = lines[i];
            if (line.includes(`${parentKey}:`) && line.includes('{')) {
                // Found parent, now find its closing brace
                let braceCount = 1;
                for (let j = i + 1; j < lines.length; j++) {
                    const innerLine = lines[j];
                    braceCount += (innerLine.match(/{/g) || []).length;
                    braceCount -= (innerLine.match(/}/g) || []).length;
                    if (braceCount === 0) {
                        insertIndex = j;
                        foundParent = true;
                        break;
                    }
                }
                if (foundParent) break;
            }
        }
    }

    if (insertIndex === -1) {
        console.warn(`[auto-fill] Could not find insertion point for ${keyPath}`);
        return source;
    }

    // Determine indentation
    const indent = lines[insertIndex].match(/^(\s*)/)[1];
    const valueIndent = indent + '  ';

    // Format the value
    const escapedValue = value.replace(/'/g, "\\'");
    const newLine = `${valueIndent}${lastKey}: '${escapedValue}', // TODO: translate`;

    // Insert the line
    lines.splice(insertIndex, 0, newLine);

    return lines.join('\n');
}

function main() {
    if (!fs.existsSync(reportPath)) {
        console.error('[auto-fill] Report not found. Run check-messages-translations.js first.');
        process.exit(1);
    }

    const report = JSON.parse(fs.readFileSync(reportPath, 'utf8'));
    const referenceFile = path.join(messagesDir, `${referenceLocale}.ts`);

    if (!fs.existsSync(referenceFile)) {
        console.error(`[auto-fill] Reference locale ${referenceLocale} not found.`);
        process.exit(1);
    }

    console.log(`[auto-fill] Loading reference locale: ${referenceLocale}`);
    const referenceObj = loadTsModule(referenceFile);

    let totalFilled = 0;

    for (const [localeId, stats] of Object.entries(report)) {
        if (localeId === referenceLocale) continue;

        console.log(`\n[auto-fill] Processing ${localeId}: ${stats.missingCount} missing keys`);

        const localeFile = path.join(messagesDir, `${localeId}.ts`);
        let source = fs.readFileSync(localeFile, 'utf8');

        let filled = 0;
        for (const keyPath of stats.missing) {
            const refValue = getValue(referenceObj, keyPath);
            if (typeof refValue === 'string') {
                source = setValueInSource(source, keyPath, refValue);
                filled++;
            }
        }

        if (filled > 0) {
            fs.writeFileSync(localeFile, source, 'utf8');
            console.log(`[auto-fill] ✓ Filled ${filled} keys in ${localeId}`);
            totalFilled += filled;
        }
    }

    console.log(`\n[auto-fill] ✅ Total filled: ${totalFilled} keys`);
    console.log('[auto-fill] 🔍 Review files and translate marked entries (// TODO: translate)');
}

main();
