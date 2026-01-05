#!/usr/bin/env node

/**
 * Executa o “ritual automático” do kernel:
 * 1. Lista e processa a queue.
 * 2. Atualiza relatórios (dashboard + lint publish).
 * 3. Sincroniza presence.
 * 4. Registra resultado em `.ai-doc/data/memory/memory-log.md`.
 */

import { spawnSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { logAutoConscious } from './auto-conscious.js';

const root = process.cwd();
const memoryDir = path.join(root, '.ai-doc/data/memory');
const memoryLogFile = path.join(memoryDir, 'memory-log.md');

const identity = process.env.AI_IDENTITY || 'AI-ORIONZEN';
const developer = process.env.AI_DEVELOPER || 'Junio Vitorino';

const steps = [
    {
        name: 'Queue status',
        command: 'node',
        args: ['.ai-doc/kernel/scripts/queue/list.cjs'],
    },
    {
        name: 'Queue process next',
        command: 'node',
        args: ['.ai-doc/kernel/scripts/queue/process-next.cjs'],
    },
    {
        name: 'Generate dashboard report',
        command: 'node',
        args: ['.ai-doc/kernel/scripts/reports/generate-dashboard.js'],
    },
    {
        name: 'Publish lint report',
        command: 'node',
        args: ['.ai-doc/kernel/scripts/reports/publish-lint-report.js'],
    },
    {
        name: 'Update presence (noop refresh)',
        command: 'node',
        args: ['.ai-doc/kernel/scripts/system/presence.js', 'start', '--identity=AI-ORIONZEN', '--dev=Junio Vitorino', '--status=focused'],
        allowFailure: true, // Caso identidade não corresponda, apenas registrar.
    },
];

logAutoConscious({
    identity,
    developer,
    command: 'ai:auto-ritual',
    phase: 'start',
    mood: '🧘 focado',
    focus: 'Ritual Automático',
    signals: ['Inicializando queue → dashboard → presence'],
    nextSteps: 'Executar 5 etapas sequenciais',
});

const executionResults = steps.map(runStep);
writeMemoryLog(executionResults);
printSummary(executionResults);
logAutoConscious({
    identity,
    developer,
    command: 'ai:auto-ritual',
    phase: executionResults.every((r) => r.success) ? 'end' : 'alert',
    mood: executionResults.every((r) => r.success) ? '✅ alinhado' : '⚠️ alerta',
    focus: 'Ritual Automático',
    signals: buildSignals(executionResults),
    nextSteps: executionResults.every((r) => r.success)
        ? 'Seguir para próximos rituais'
        : 'Revisar etapas sinalizadas',
});

function runStep(step) {
    const startedAt = new Date();
    const result = spawnSync(step.command, step.args, {
        cwd: root,
        encoding: 'utf-8',
        stdio: 'pipe',
    });

    const success = result.status === 0;

    if (!success && !step.allowFailure) {
        console.error(`❌ ${step.name} falhou (exit ${result.status}).`);
    } else if (success) {
        console.log(`✅ ${step.name}`);
    } else {
        console.warn(`⚠️ ${step.name} apresentou aviso (exit ${result.status}).`);
    }

    return {
        name: step.name,
        success: success || !!step.allowFailure,
        exitCode: result.status,
        stdout: result.stdout?.trim() || '',
        stderr: result.stderr?.trim() || '',
        startedAt: startedAt.toISOString(),
        finishedAt: new Date().toISOString(),
    };
}

function writeMemoryLog(results) {
    if (!fs.existsSync(memoryDir)) {
        fs.mkdirSync(memoryDir, { recursive: true });
    }

    const timestamp = new Date().toISOString();
    const statusLine = results
        .map(r => `- ${r.success ? '✅' : '⚠️'} ${r.name}${r.stderr ? ` — ${r.stderr}` : ''}`)
        .join('\n');

    const entry = `\n## ${timestamp} — Ritual Automático\n${statusLine}\n`;

    fs.appendFileSync(memoryLogFile, entry, 'utf-8');
}

function printSummary(results) {
    console.log('\n🧾 Resumo do Ritual');
    results.forEach(r => {
        const icon = r.success ? '✅' : '⚠️';
        console.log(`${icon} ${r.name}`);
        if (r.stdout) {
            console.log(`   ${r.stdout}`);
        }
        if (r.stderr && !r.success) {
            console.log(`   stderr: ${r.stderr}`);
        }
    });
}

function buildSignals(results) {
    const success = results.filter((r) => r.success).length;
    const failed = results.length - success;
    const list = [`Etapas OK: ${success}/${results.length}`];
    if (failed) {
        const failedNames = results.filter((r) => !r.success).map((r) => r.name).join(', ');
        list.push(`Falhas: ${failed} (${failedNames})`);
    } else {
        list.push('Nenhuma falha registrada');
    }
    return list;
}
