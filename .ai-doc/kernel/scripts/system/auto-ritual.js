<<<<<<< HEAD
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
=======
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const rootDir = process.cwd();
const cli = parseArgs(process.argv.slice(2));
const errors = [];

const presenceDefaults = readPresenceDefaults();

main();

function main() {
    runQueueSteps();
    runDashboard();
    runDocsLint();
    updatePresence();
    logMemoryEvent();

    if (errors.length > 0) {
        console.error('\n❌ Ritual automático finalizado com erros.');
        process.exit(1);
    }

    console.log('\n✨ Ritual automático concluído com sucesso!');
}

function runQueueSteps() {
    if (cli.skipQueue) {
        console.log('⏭️  Passo de queue ignorado (--skip-queue).');
        return;
    }

    safeStep('Listar status da queue', 'node', ['.ai-doc/kernel/scripts/queue/list.cjs']);
    safeStep('Processar próximo item da queue', 'node', ['.ai-doc/kernel/scripts/queue/process-next.cjs']);
}

function runDashboard() {
    if (cli.skipDashboard) {
        console.log('⏭️  Geração de dashboard ignorada (--skip-dashboard).');
        return;
    }

    safeStep('Gerar dashboard', 'node', ['.ai-doc/kernel/scripts/reports/generate-dashboard.js']);
}

function runDocsLint() {
    if (cli.skipLint) {
        console.log('⏭️  Lint de documentação ignorado (--skip-lint).');
        return;
    }

    safeStep('Executar lint de documentação', 'node', ['.ai-doc/ai-modules/___analysis/scripts/docs/lint-docs.js']);
}

function updatePresence() {
    if (cli.skipPresence) {
        console.log('⏭️  Atualização de presença ignorada (--skip-presence).');
        return;
    }

    const identity =
        cli.identity ||
        presenceDefaults.identity ||
        process.env.AI_IDENTITY;

    const dev =
        cli.dev ||
        cli.developer ||
        presenceDefaults.dev ||
        process.env.AI_DEV ||
        presenceDefaults.devFallback;

    if (!identity || !dev) {
        console.log('ℹ️  Presença não atualizada (informe --identity e --dev ou configure presence.json).');
        return;
    }

    const ide = cli.ide || process.env.AI_IDE || 'auto-ritual';
    const status = cli.status || presenceDefaults.status || 'focused';
    const task = cli.task || presenceDefaults.task || null;

    const args = [
        'run',
        'ai:presence',
        '--',
        'start',
        '--identity',
        identity,
        '--dev',
        dev,
        '--ide',
        ide,
        '--status',
        status,
    ];

    if (task) {
        args.push('--task', task);
    }

    const updated = safeStep('Atualizar presença', 'npm', args);

    if (updated) {
        presenceDefaults.identity = identity;
        presenceDefaults.dev = dev;
    }
}

function logMemoryEvent() {
    if (cli.skipLog) {
        console.log('⏭️  Registro no memory-log ignorado (--skip-log).');
        return;
    }

    const identity = presenceDefaults.identity || cli.identity || 'AI-Agent';
    const message = cli.logMessage || `Auto-ritual executado por ${identity} (queue + dashboard + lint)`;
    safeStep('Registrar memory-log', 'node', ['.ai-doc/kernel/scripts/memory/log-event.cjs', message]);
}

function safeStep(label, command, args = []) {
    console.log(`\n▶️  ${label}`);
    const result = spawnSync(command, args, {
        stdio: 'inherit',
        shell: false,
        cwd: rootDir,
    });

    if (result.status !== 0) {
        errors.push(label);
        console.error(`❌ ${label} falhou (exit code ${result.status}).`);
        return false;
    }

    console.log(`✅ ${label} concluído`);
    return true;
}

function parseArgs(argv) {
    const parsed = {};

    for (let i = 0; i < argv.length; i++) {
        const arg = argv[i];
        if (!arg.startsWith('--')) continue;

        const [rawKey, rawValue] = arg.slice(2).split('=');
        const key = toCamelCase(rawKey);

        if (rawValue !== undefined) {
            parsed[key] = coerceValue(rawValue);
            continue;
        }

        const next = argv[i + 1];
        if (next && !next.startsWith('--')) {
            parsed[key] = coerceValue(next);
            i++;
        } else {
            parsed[key] = true;
        }
    }

    return parsed;
}

function coerceValue(value) {
    if (value === 'true') return true;
    if (value === 'false') return false;
    return value;
}

function toCamelCase(value) {
    return value.replace(/-([a-z])/g, (_, char) => char.toUpperCase());
}

function readPresenceDefaults() {
    const presencePath = path.join(rootDir, '.ai-doc/data/live-state/presence.json');

    if (!fs.existsSync(presencePath)) {
        return {};
    }

    try {
        const payload = JSON.parse(fs.readFileSync(presencePath, 'utf-8'));
        return {
            identity: payload.current_identity,
            dev: payload.current_dev,
            devFallback: payload.current_dev,
            task: Array.isArray(payload.active_tasks) ? payload.active_tasks[0] : null,
            status: payload.status,
        };
    } catch (error) {
        console.warn(`⚠️  Não foi possível ler presence.json: ${error.message}`);
        return {};
    }
>>>>>>> feature/poc-vitest4
}
