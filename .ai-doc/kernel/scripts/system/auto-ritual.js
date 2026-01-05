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
}
