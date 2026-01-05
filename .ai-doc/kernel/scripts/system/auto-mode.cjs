#!/usr/bin/env node

const fs = require('node:fs');
const path = require('node:path');
const { execSync, spawnSync } from 'node:child_process';

const AI_DOC_ROOT = path.resolve(__dirname, '../../..');
const PROJECT_ROOT = path.resolve(AI_DOC_ROOT, '..');
const LIVE_STATE_FILE = path.join(AI_DOC_ROOT, 'data/live-state/auto-mode.json');
const LIVE_STATE_DIR = path.dirname(LIVE_STATE_FILE);
const TASKS_ROOT = path.join(AI_DOC_ROOT, 'data/tasks');
const DASHBOARD_HOOK = path.join(AI_DOC_ROOT, 'kernel/scripts/system/orchestration-dashboard-update.mjs');

const DEFAULT_HEARTBEAT_MS = 60_000;
const AUTO_RITUAL_COMMAND = 'npm run ai:auto-ritual';

let currentState = null;
let cleanupTriggered = false;

main().catch(error => {
    console.error(`❌ ${error.message}`);
    cleanup('error');
    triggerDashboardUpdate('error');
    process.exit(1);
});

async function main() {
    const { scope, source, heartbeatMs } = parseArgs();
    const initialState = buildInitialState(scope, source, heartbeatMs);

    ensureLiveStateDir();
    ensureNoActiveState();

    currentState = initialState;
    persistState();

    registerSignalHandlers(() => {
        console.log('\n🛑 Execução interrompida pelo usuário. Limpando estado...');
        cleanup('interrupted');
        process.exit(1);
    });

    let cleanupReason = 'completed';

    try {
        if (initialState.mode === 'timer') {
            await runTimerLoop(initialState);
            cleanupReason = 'timer_complete';
        } else if (initialState.mode === 'until-task') {
            await runUntilTaskLoop(initialState);
            cleanupReason = 'task_complete';
        } else {
            throw new Error(`Modo desconhecido: ${initialState.mode}`);
        }

        console.log('✅ Auto-drive concluído');
    } catch (error) {
        cleanupReason = 'error';
        throw error;
    } finally {
        cleanup(cleanupReason);
        await updateDashboard(cleanupReason);
    }

    function runTimerLoop(state) {
        const endTimestamp = Date.parse(state.until);
        let cycle = 1;
        console.log(`🚀 Auto-drive (timer) ativado. Encerramento previsto: ${state.until}`);

        return loop(async () => {
            const remainingMs = Math.max(0, endTimestamp - Date.now());
            updateState({
                lastHeartbeat: new Date().toISOString(),
                heartbeatCount: cycle,
                remainingMs,
                progress: calculateProgress(state.durationMs, remainingMs)
            });

            logCycle(cycle, `Timer ativo – faltam ${formatDuration(remainingMs)}`);
            await runAutoRitual(cycle);

            cycle += 1;
            return remainingMs > 0;
        }, state.heartbeatMs);
    }

    async function runUntilTaskLoop(state) {
        const targetId = state.targetTask.identifier;
        console.log(`🚀 Auto-drive (until-task) monitorando: ${targetId}`);

        const taskPath = await resolveTaskFile(targetId);
        if (!taskPath) throw new Error(`Task "${targetId}" não encontrada em .ai-doc/data/tasks`);

        updateState({
            targetTask: {
                ...currentState.targetTask,
                path: path.relative(PROJECT_ROOT, taskPath)
            }
        });

        let cycle = 1;
        return loop(async () => {
            const status = await readTaskStatus(taskPath);
            updateState({
                lastHeartbeat: new Date().toISOString(),
                heartbeatCount: cycle,
                targetTask: {
                    ...currentState.targetTask,
                    status
                }
            });

            logCycle(cycle, `Task ${targetId} está com status "${status}"`);
            if (isTaskDone(status)) {
                console.log(`🎯 Task ${targetId} concluída. Encerrando auto-drive.`);
                return false;
            }

            await runAutoRitual(cycle);
            cycle += 1;
            return true;
        }, state.heartbeatMs);
    }
}

function parseArgs() {
    const args = process.argv.slice(2);
    const scope = getOption(args, 'scope');
    const source = getOption(args, 'source') || 'cli';
    const heartbeatInput = getOption(args, 'heartbeat');
    const heartbeatMs = heartbeatInput ? parseDurationString(heartbeatInput, DEFAULT_HEARTBEAT_MS) : DEFAULT_HEARTBEAT_MS;

    if (!scope) {
        throw new Error('Parâmetro obrigatório ausente: --scope. Exemplos: --scope="timer 30m" ou --scope="until-task AI-123"');
    }

    return { scope: scope.trim(), source, heartbeatMs };
}

function getOption(args, name) {
    const inline = args.find(arg => arg.startsWith(`--${name}=`));
    if (inline) {
        return inline.slice(name.length + 3);
    }
    const index = args.indexOf(`--${name}`);
    if (index !== -1) {
        return args[index + 1];
    }
    return null;
}

function buildInitialState(scope, source, heartbeatMs) {
    const timerMatch = scope.match(/^timer\s+(\d+)([smh]?)$/i);
    const untilMatch = scope.match(/^until-task\s+(.+)$/i);

    const baseState = {
        status: 'active',
        scope,
        source,
        heartbeatMs,
        activatedAt: new Date().toISOString(),
        heartbeatCount: 0,
        lastHeartbeat: null
    };

    if (timerMatch) {
        const amount = Number.parseInt(timerMatch[1], 10);
        const unit = (timerMatch[2] || 'm').toLowerCase();
        const durationMs = durationToMs(amount, unit);
        if (!durationMs) {
            throw new Error(`Duração inválida para timer: ${timerMatch[0]}`);
        }

        return {
            ...baseState,
            mode: 'timer',
            durationMs,
            remainingMs: durationMs,
            until: new Date(Date.now() + durationMs).toISOString()
        };
    }

    if (untilMatch) {
        const identifier = untilMatch[1].trim();
        if (!identifier) {
            throw new Error('Escopo until-task precisa informar o identificador da task. Ex: "until-task AI-ORIONZEN--TASK-20260105"');
        }

        return {
            ...baseState,
            mode: 'until-task',
            until: null,
            targetTask: {
                identifier,
                status: 'unknown',
                path: null
            }
        };
    }

    throw new Error('Escopo inválido. Utilize "timer <duração>" ou "until-task <TASK_ID>".');
}

async function runAutoRitual(cycle) {
    try {
        execSync(AUTO_RITUAL_COMMAND, { stdio: 'inherit', cwd: PROJECT_ROOT });
    } catch (error) {
        console.error(`⚠️ Falha ao executar ciclo ${cycle}: ${error.message}`);
    }
}

function resolveTaskFile(identifier) {
    if (!fs.existsSync(TASKS_ROOT)) {
        return null;
    }

    // Absolute or relative path inside .ai-doc/data/tasks
    const candidate = path.isAbsolute(identifier)
        ? identifier
        : path.join(TASKS_ROOT, identifier);
    if (fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
        return candidate;
    }

    const normalized = identifier.toLowerCase();
    const stack = [TASKS_ROOT];

    while (stack.length) {
        const dir = stack.pop();
        const entries = fs.readdirSync(dir, { withFileTypes: true });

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

function readTaskStatus(taskPath) {
    try {
        const content = fs.readFileSync(taskPath, 'utf-8');
        const match = content.match(/status:\s*([A-Za-z_]+)/i);
        return match ? match[1].trim() : 'unknown';
    } catch (error) {
        console.warn(`⚠️ Não foi possível ler status da task (${error.message})`);
        return 'unknown';
    }
}

function ensureLiveStateDir() {
    fs.mkdirSync(LIVE_STATE_DIR, { recursive: true });
}

function ensureNoActiveState() {
    if (!fs.existsSync(LIVE_STATE_FILE)) {
        return;
    }
    try {
        const existing = JSON.parse(fs.readFileSync(LIVE_STATE_FILE, 'utf-8'));
        if (existing.status && existing.status.toLowerCase() === 'active') {
            throw new Error('Já existe uma execução auto-drive ativa. Finalize-a antes de iniciar outra.');
        }
    } catch (error) {
        // Se o JSON estiver corrompido, apenas registra aviso e continua
        console.warn(`⚠️ Estado anterior inválido: ${error.message}. Sobrescrevendo.`);
    }
}

function updateState(partial) {
    currentState = {
        ...currentState,
        ...partial
    };
    persistState();
}

function triggerDashboardUpdate(reason) {
    if (!fs.existsSync(DASHBOARD_HOOK)) {
        return;
    }

    const result = spawnSync(process.execPath, [DASHBOARD_HOOK, `--reason=${reason}`], {
        stdio: 'inherit',
    });

    if (result.status !== 0) {
        console.warn('⚠️ Falha ao atualizar dashboard de orquestração automaticamente.');
    }
}

function persistState() {
    if (!currentState) {
        return;
    }
    fs.writeFileSync(LIVE_STATE_FILE, JSON.stringify(currentState, null, 2));
}

function cleanup(reason = 'completed') {
    if (cleanupTriggered || !currentState) {
        return;
    }
    cleanupTriggered = true;
    currentState = {
        ...currentState,
        status: 'inactive',
        finishedAt: new Date().toISOString(),
        reason
    };
    persistState();
}

function registerSignalHandlers(handler) {
    ['SIGINT', 'SIGTERM'].forEach(signal => {
        process.on(signal, handler);
    });
}

function durationToMs(amount, unit) {
    if (!Number.isFinite(amount) || amount < 0) {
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

function parseDurationString(value, fallback) {
    if (!value) {
        return fallback;
    }
    const match = value.trim().match(/^(\d+)([smh])$/i);
    if (!match) {
        return fallback;
    }
    const amount = Number.parseInt(match[1], 10);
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

async function loop(step, heartbeatMs) {
    while (await step()) {
        await sleep(heartbeatMs);
    }
}

function logCycle(cycle, message) {
    console.log(`[AUTO-LOOP] (#${cycle}) ${message}`);
}

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function isTaskDone(status) {
    if (!status) {
        return false;
    }
    const normalized = status.toLowerCase();
    return ['done', 'completed', 'closed', 'archived'].includes(normalized);
}
