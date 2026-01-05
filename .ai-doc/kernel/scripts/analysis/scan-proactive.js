#!/usr/bin/env node

/**
 * Executa os scanners críticos em sequência e registra alertas/diffs.
 *
 * Fluxo:
 * 1. Garantir/sincronizar active-state.
 * 2. Rodar analyze-project (fingerprint).
 * 3. Comparar active-state antes/depois.
 * 4. Gerar relatório em `.ai-doc/data/analysis/findings/`.
 * 5. Se houver diffs, abrir item no inbox da queue.
 * 6. Registrar no memory-log.
 */

import { spawnSync } from 'child_process';
import fs from 'fs';
import path from 'path';

const root = process.cwd();
const activeStatePath = path.join(root, '.ai-doc/data/analysis/active-state.json');
const findingsDir = path.join(root, '.ai-doc/data/analysis/findings');
const queueInboxDir = path.join(root, '.ai-doc/queue/inbox');
const memoryLogFile = path.join(root, '.ai-doc/data/memory/memory-log.md');

const timestamp = new Date();
const timestampSlug = timestamp.toISOString().replace(/[:.]/g, '-');
const dateLabel = timestamp.toISOString().split('T')[0];

const steps = [
    {
        name: 'Ensure active-state',
        command: 'node',
        args: ['.ai-doc/ai-modules/___analysis/scripts/active-state/ensure-active-state.js'],
    },
    {
        name: 'Sync active-state template',
        command: 'node',
        args: ['.ai-doc/ai-modules/___analysis/scripts/active-state/sync-active-state.js'],
    },
    {
        name: 'Analyze project (fingerprint)',
        command: 'node',
        args: ['.ai-doc/kernel/scripts/reports/analyze-project.js'],
    },
];

main();

function main() {
    ensureDirs([findingsDir, queueInboxDir, path.dirname(memoryLogFile)]);

    const beforeState = readJson(activeStatePath);
    const results = steps.map(runStep);
    const afterState = readJson(activeStatePath);

    const diffs = diffObjects(beforeState, afterState);

    const findingPath = writeFinding(results, diffs);
    if (diffs.length > 0) {
        createQueueEntry(diffs, findingPath);
    }
    appendMemoryLog(results, diffs, findingPath);

    printSummary(results, diffs, findingPath);
    process.exit(results.every(r => r.success) ? 0 : 1);
}

function ensureDirs(dirs) {
    dirs.forEach(dir => {
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
    });
}

function runStep(step) {
    const startedAt = new Date();
    const result = spawnSync(step.command, step.args, {
        cwd: root,
        encoding: 'utf-8',
        stdio: 'pipe',
    });
    const success = result.status === 0;
    if (success) {
        console.log(`✅ ${step.name}`);
    } else {
        console.error(`❌ ${step.name} falhou (exit ${result.status}).`);
    }
    return {
        name: step.name,
        success,
        exitCode: result.status,
        stdout: (result.stdout || '').trim(),
        stderr: (result.stderr || '').trim(),
        startedAt: startedAt.toISOString(),
        finishedAt: new Date().toISOString(),
    };
}

function readJson(file) {
    if (!fs.existsSync(file)) {
        return {};
    }
    try {
        return JSON.parse(fs.readFileSync(file, 'utf-8'));
    } catch (error) {
        console.warn(`⚠️ Não foi possível ler ${file}: ${error.message}`);
        return {};
    }
}

function diffObjects(before, after, prefix = '') {
    const diffs = [];
    const keys = new Set([...Object.keys(before || {}), ...Object.keys(after || {})]);
    keys.forEach(key => {
        const pathKey = prefix ? `${prefix}.${key}` : key;
        const beforeVal = before ? before[key] : undefined;
        const afterVal = after ? after[key] : undefined;

        if (isObject(beforeVal) && isObject(afterVal)) {
            diffs.push(...diffObjects(beforeVal, afterVal, pathKey));
            return;
        }

        if (JSON.stringify(beforeVal) !== JSON.stringify(afterVal)) {
            diffs.push({
                path: pathKey,
                before: beforeVal,
                after: afterVal,
            });
        }
    });
    return diffs;
}

function isObject(value) {
    return value && typeof value === 'object' && !Array.isArray(value);
}

function writeFinding(results, diffs) {
    const fileName = `analysis--scan-proactive--${timestampSlug}.md`;
    const filePath = path.join(findingsDir, fileName);

    const content = [
        '# 🔍 Relatório Automático – Scan Proativo',
        `- **Executado em**: ${timestamp.toISOString()}`,
        `- **Comando**: npm run ai:scan-proactive`,
        '',
        '## 🚦 Resultado das Etapas',
        ...results.map(r => `- ${r.success ? '✅' : '❌'} **${r.name}** (exit ${r.exitCode})`),
        '',
        '## 🔄 Diferenças detectadas em `active-state.json`',
        diffs.length
            ? diffs.map(d => `- \`${d.path}\`: \`${JSON.stringify(d.before)}\` ➜ \`${JSON.stringify(d.after)}\``).join('\n')
            : '- Nenhuma diferença detectada.',
        '',
        '## 🗂 Referências',
        '- `.ai-doc/data/analysis/active-state.json`',
        '- `.ai-doc/data/reports/project-context-summary.txt`',
    ].join('\n');

    fs.writeFileSync(filePath, content, 'utf-8');
    return filePath;
}

function createQueueEntry(diffs, findingPath) {
    const slug = `${dateLabel}--scan-alert.md`;
    const filePath = path.join(queueInboxDir, slug);
    const lines = [
        '# 📥 Alerta – Scan Proativo',
        `- **Data**: ${timestamp.toISOString()}`,
        `- **Relatório**: ${path.relative(queueInboxDir, findingPath)}`,
        '',
        '## Diferenças detectadas',
        ...diffs.map(d => `- ${d.path}: \`${JSON.stringify(d.before)}\` ➜ \`${JSON.stringify(d.after)}\``),
        '',
        'Revise o relatório, abra task se necessário e mova este arquivo para archive após tratar.',
    ];
    fs.writeFileSync(filePath, lines.join('\n'), 'utf-8');
}

function appendMemoryLog(results, diffs, findingPath) {
    const entryLines = [
        '',
        `## ${timestamp.toISOString()} — Scan Proativo`,
        '- Resultado:',
        ...results.map(r => `  - ${r.success ? '✅' : '❌'} ${r.name}`),
        `- Relatório: ${path.relative(path.dirname(memoryLogFile), findingPath)}`,
        `- Diferenças: ${diffs.length}`,
    ];
    fs.appendFileSync(memoryLogFile, entryLines.join('\n'), 'utf-8');
}

function printSummary(results, diffs, findingPath) {
    console.log('\n🧾 Resumo do Scan Proativo');
    results.forEach(r => {
        const icon = r.success ? '✅' : '❌';
        console.log(`${icon} ${r.name}`);
        if (r.stderr && !r.success) {
            console.log(`   stderr: ${r.stderr}`);
        }
    });
    console.log(`\nRelatório: ${findingPath}`);
    if (diffs.length) {
        console.log('⚠️ Diferenças detectadas:');
        diffs.forEach(d => console.log(`- ${d.path}: ${JSON.stringify(d.before)} ➜ ${JSON.stringify(d.after)}`));
    } else {
        console.log('✅ Nenhuma diferença em active-state.json.');
    }
}
