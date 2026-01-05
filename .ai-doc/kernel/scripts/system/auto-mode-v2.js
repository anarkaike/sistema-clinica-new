import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const aiDocRoot = path.resolve(__dirname, '../../..');
const projectRoot = path.resolve(aiDocRoot, '..');
const liveStateDir = path.join(aiDocRoot, 'data/live-state');
const AUTO_MODE_FILE = path.join(liveStateDir, 'auto-mode.json');
const TASKS_ROOT = path.join(aiDocRoot, 'data/tasks');
const DEFAULT_HEARTBEAT_MS = 30_000;

let currentState = null;
let isCleaningUp = false;

async function main() {
    try {
        const { scope, source, heartbeatMs } = parseArgs();
        const initialState = buildInitialState(scope, source, heartbeatMs);

        await ensureLiveStateDir();
        currentState = initialState;
        await persistState();

        registerSignalHandlers(async () => {
            console.log('\n🛑 Execução interrompida pelo usuário. Limpando estado...');
            await cleanup();
            process.exit(0);
        });

        if (initialState.mode === 'timer') {
            await runTimerLoop(initialState, heartbeatMs);
        } else if (initialState.mode === 'until-task') {
            await runUntilTaskLoop(initialState, heartbeatMs);
        }

        console.log('✅ Auto-drive concluído');
    } catch (error) {
        console.error(`❌ Falha no auto-loop: ${error.message}`);
        process.exit(1);
    } finally {
        await cleanup();
    }
}

function parseArgs() {
    const args = process.argv.slice(2);

    if (args.includes('--help') || args.includes('-h')) {
        printHelp();
        process.exit(0);
    }

    const scope = getOption(args, 'scope');
    const source = getOption(args, 'source') || 'cli';
    const heartbeatInput = getOption(args, 'heartbeat');
    const heartbeatMs = heartbeatInput ? parseDurationString(heartbeatInput, DEFAULT_HEARTBEAT_MS) : DEFAULT_HEARTBEAT_MS;

    if (!scope) {
        throw new Error('Parâmetro obrigatório ausente: --scope. Exemplos: --scope="timer 30m" ou --scope="until-task AI-123".');
    }

    return { scope, source, heartbeatMs };
}

function printHelp() {
    console.log(`
Usage: npm run ai:auto -- --scope="<tipo>"

Tipos suportados:
  • timer <duração>        → Ex.: timer 5m, timer 30s, timer 1h
  • until-task <TASK_ID>   → Ex.: until-task AI-ORIONZEN--TASK-20260105

Flags adicionais:
  --heartbeat=<n>s|m|h     → Intervalo de batimento (default 30s)
  --source=<string>        → Origem registrada no auto-mode.json
`);
}

function getOption(args, name) {
    const withEquals = args.find((arg) => arg.startsWith(`--${name}=`));
    if (withEquals) {
        return withEquals.slice(name.length + 3);
    }

    const index = args.indexOf(`--${name}`);
    if (index !== -1) {
        return args[index + 1];
    }

    return null;
}

function buildInitialState(scope, source, heartbeatMs) {
    const normalized = scope.trim();
    const timerMatch = normalized.match(/^timer\s+(\d+)([smh]?)$/i);
    const untilMatch = normalized.match(/^until-task\s+(.+)$/i);

    if (timerMatch) {
        const amount = parseInt(timerMatch[1], 10);
        const unit = timerMatch[2] || 'm';
        const durationMs = durationToMs(amount, unit);

        if (!durationMs) {
            throw new Error(`Duração inválida para timer: ${timerMatch[0]}`);
        }

        return {
            status: 'active',
            mode: 'timer',
            scope: normalized,
            source,
            heartbeatMs,
            durationMs,
            remainingMs: durationMs,
            until: new Date(Date.now() + durationMs).toISOString(),
            activatedAt: new Date().toISOString(),
            heartbeatCount: 0,
            lastHeartbeat: null,
        };
    }

    if (untilMatch) {
        const identifier = untilMatch[1].trim();
        if (!identifier) {
            throw new Error('Escopo until-task precisa informar o identificador da task. Ex: "until-task AI-ORIONZEN--TASK-20260105"');
        }

        return {
            status: 'active',
            mode: 'until-task',
            scope: normalized,
            source,
            heartbeatMs,
            activatedAt: new Date().toISOString(),
            heartbeatCount: 0,
            lastHeartbeat: null,
            targetTask: {
                identifier,
                status: 'unknown',
                path: null,
            },
        };
    }

    throw new Error('Escopo inválido. Utilize "timer <duração>" ou "until-task <TASK_ID>".');
}

async function runTimerLoop(state, heartbeatMs) {
    const endTimestamp = Date.parse(state.until);
    let cycle = 1;

    console.log(`🚀 Auto-drive (timer) ativado. Encerramento previsto: ${state.until}`);

    while (Date.now() < endTimestamp) {
        const remainingMs = Math.max(0, endTimestamp - Date.now());
        await updateState({
            lastHeartbeat: new Date().toISOString(),
            remainingMs,
            heartbeatCount: cycle,
            progress: calculateProgress(state.durationMs, remainingMs),
        });

        logCycle(cycle, `Timer ativo – faltam ${formatDuration(remainingMs)}`);
        await sleep(Math.min(heartbeatMs, remainingMs));
        cycle += 1;
    }

    logCycle(cycle, 'Timer concluído');
}

async function runUntilTaskLoop(state, heartbeatMs) {
    const targetId = state.targetTask.identifier;
    console.log(`🚀 Auto-drive (until-task) monitorando: ${targetId}`);

    const taskPath = await resolveTaskFile(targetId);
    if (!taskPath) {
        throw new Error(`Task "${targetId}" não encontrada em .ai-doc/data/tasks`);
    }

    await updateState({
        targetTask: {
            ...currentState.targetTask,
            path: path.relative(projectRoot, taskPath),
        },
    });

    let cycle = 1;

    while (true) {
        const status = await readTaskStatus(taskPath);
        await updateState({
            lastHeartbeat: new Date().toISOString(),
            heartbeatCount: cycle,
            targetTask: {
                ...currentState.targetTask,
                status,
            },
        });

        logCycle(cycle, `Task ${targetId} está com status "${status}"`);

        if (status.toLowerCase() === 'done') {
            console.log(`🎯 Task ${targetId} concluída. Encerrando auto-drive.`);
            break;
        }

        await sleep(heartbeatMs);
        cycle += 1;
    }
}

async function resolveTaskFile(identifier) {
    if (!(await exists(TASKS_ROOT))) {
        return null;
    }

    const directCandidate = path.join(TASKS_ROOT, identifier);
    if (await exists(directCandidate)) {
        const stats = await fs.stat(directCandidate);
        if (stats.isFile()) {
            return directCandidate;
        }
    }

    const normalized = identifier.toLowerCase();
    const stack = [TASKS_ROOT];

    while (stack.length) {
        const dir = stack.pop();
        const entries = await fs.readdir(dir, { withFileTypes: true });

        for (const entry of entries) {
            const entryPath = path.join(dir, entry.name);

            if (entry.isDirectory()) {
                stack.push(entryPath);
                continue;
            }

            if (!entry.name.endsWith('.md')) {
                continue;
            }

            if (entry.name.toLowerCase().includes(normalized)) {
                return entryPath;
            }
        }
    }

    return null;
}

async function readTaskStatus(taskPath) {
    try {
        const content = await fs.readFile(taskPath, 'utf-8');
        const match = content.match(/status:\s*([A-Za-z_]+)/i);
        return match ? match[1].trim() : 'unknown';
    } catch (error) {
        console.warn(`⚠️ Não foi possível ler status da task (${error.message})`);
        return 'unknown';
    }
}

async function ensureLiveStateDir() {
    await fs.mkdir(liveStateDir, { recursive: true });
}

async function updateState(partial) {
    currentState = {
        ...currentState,
        ...partial,
    };
    await persistState();
}

async function persistState() {
    if (!currentState) {
        return;
    }
    await fs.writeFile(AUTO_MODE_FILE, JSON.stringify(currentState, null, 2));
}

async function cleanup() {
    if (isCleaningUp || !currentState) {
        return;
    }
    isCleaningUp = true;
    currentState = {
        ...currentState,
        status: 'inactive',
        finishedAt: new Date().toISOString(),
    };
    await persistState();
}

function registerSignalHandlers(handler) {
    ['SIGINT', 'SIGTERM'].forEach((signal) => {
        process.on(signal, handler);
    });
}

function durationToMs(amount, unitRaw) {
    const unit = unitRaw.toLowerCase();
    if (Number.isNa� to Ms amount) {
        return null;
    }

    switch (unit) {
        case 's':
            return amount * 1000;
        case 'm':
            return amount * 60 * 1000;
        case 'h':
            return amount * 60 * 60 * 1000;
        default:
            return null;
    }
}

function parseDurationString(text, fallback) {
    if (!text) {
        return fallback;
    }

    const match = text.trim().match(/^(\d+)([smh])$/i);
    if (!match) {
        return fallback;
    }

    const amount = parseInt(match[1], 10);
    const unit = match[2].toLowerCase();
    return durationToMs(amount, unit) ?? fallback;
}

function calculateProgress(totalMs, remainingMs) {
    if (!totalMs || totalMs <= 0) {
        return null;
    }
    const completed = totalMs - remainingMs;
    return Math.min(100, Math.max(0, Math.round((completed / totalMs) * 100)));
}

function formatDuration(ms) {
    const totalSeconds = Math.max(0, Math.floor(ms / 1000));
    const hours = Math.floor(totalSeconds / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    const parts = [];
    if (hours) parts.push(`${hours}h`);
    if (minutes) parts.push(`${minutes}m`);
    if (!hours && seconds) parts.push(`${seconds}s`);
    return parts.length ? parts.join(' ') : '0s';
}

function logCycle(cycle, message) {
    console.log(`[AUTO-LOOP] (#${cycle}) ${message}`);
}

function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

async function exists(p) {
    try {
        await fs.access(p);
        return true;
    } catch {
        return false;
    }
}

await main();
