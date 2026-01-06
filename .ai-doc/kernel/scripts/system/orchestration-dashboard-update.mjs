import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawn } from 'node:child_process';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const aiDocRoot = path.resolve(__dirname, '../../..');
const projectRoot = path.resolve(aiDocRoot, '..');
const telemetryScript = path.join(aiDocRoot, 'kernel/scripts/orchestration/generate-telemetry.js');
const autoModePath = path.join(aiDocRoot, 'data/live-state/auto-mode.json');
const managerLogPath = path.join(aiDocRoot, 'data/identity/manager-log.md');
const windowsDir = path.join(aiDocRoot, 'data/live-state/windows');
const journalDir = path.join(aiDocRoot, 'data/orchestration/journal');

const HEARTS = [
    { id: 'Heart-01 · Neon Pulse', persona: 'AI-JAY', windowId: 'winds-1', windowLabel: 'winds-1' },
    { id: 'Heart-02 · Upside Down', persona: 'AI-STRANGE', windowId: 'cursor-1', windowLabel: 'cursor-1' },
    { id: 'Heart-03 · Sierra Heist', persona: 'AI-SIERRA', windowId: 'trae-1', windowLabel: 'trae-1' },
    { id: 'Heart-04 · Wednesday Echo', persona: 'AI-WEDNESDAY', windowId: 'cursor-2', windowLabel: 'cursor-2' },
    { id: 'Heart-05 · Rick Portal', persona: 'AI-RICK', windowId: 'CLI-DEMO', windowLabel: 'CLI-DEMO' },
    { id: 'Heart-06 · Backfill', persona: null, windowId: 'buffer', windowLabel: 'buffer' },
];

const args = parseArgs(process.argv.slice(2));
const reason = args.reason || 'manual-run';
const skipTelemetry = Boolean(args.skipTelemetry);
const timezone = args.timezone || 'America/Sao_Paulo';

async function main() {
    try {
        if (!skipTelemetry) {
            await runTelemetryGenerator();
        }

        const telemetry = await collectTelemetry();
        await updateDailyJournal(telemetry);

        console.log(`🫀 Dashboard/journal atualizados automaticamente (motivo: ${reason}).`);
    } catch (error) {
        console.error(`⚠️ Falha ao atualizar painel de corações: ${error.message}`);
        process.exit(1);
    }
}

async function runTelemetryGenerator() {
    await new Promise((resolve, reject) => {
        const proc = spawn('node', [telemetryScript], {
            cwd: projectRoot,
            stdio: 'inherit',
        });
        proc.on('close', (code) => {
            if (code !== 0) {
                reject(new Error(`generate-telemetry.js saiu com código ${code}`));
                return;
            }
            resolve();
        });
    });
}

async function collectTelemetry() {
    const [managerLogRaw, autoMode, windows] = await Promise.all([
        safeReadFile(managerLogPath),
        readJson(autoModePath),
        readWindows(),
    ]);

    const managerEvents = parseManagerLog(managerLogRaw);
    const now = new Date();

    const hearts = HEARTS.map((config) => buildHeartTelemetry(config, managerEvents, windows, now));

    return {
        now,
        autoMode,
        managerEvents,
        hearts,
    };
}

function buildHeartTelemetry(config, managerEvents, windows, now) {
    if (!config.persona) {
        return {
            id: config.id,
            persona: null,
            windowLabel: config.windowLabel,
            statusLabel: '⚫ Reserva / standby',
            severity: 'info',
            note: 'Reservado para failover',
        };
    }

    const latestEvent = managerEvents.find((event) => event.persona === config.persona) ?? null;
    const windowState = windows[config.windowId] || null;
    const lastPulse = latestEvent?.timestamp ?? null;
    const status = describeHeartStatus(lastPulse, now);
    const noteParts = [];

    if (windowState?.active_session?.session_id) {
        noteParts.push(`sessão ${windowState.active_session.session_id}`);
    }
    if (latestEvent && latestEvent.window && latestEvent.window !== config.windowId) {
        noteParts.push(`último lock em ${latestEvent.window}`);
    }

    return {
        id: config.id,
        persona: config.persona,
        windowLabel: config.windowLabel,
        statusLabel: status.label,
        severity: status.severity,
        lastPulse,
        note: noteParts.length ? noteParts.join(' · ') : '—',
    };
}

async function updateDailyJournal(telemetry) {
    const dateKey = formatDate(telemetry.now, timezone);
    const humanDate = formatHumanDate(telemetry.now, timezone);
    const journalPath = path.join(journalDir, `${dateKey}.md`);

    await fs.mkdir(path.dirname(journalPath), { recursive: true });

    const lines = [];
    lines.push(`# Batimento Diário — ${humanDate}`);
    lines.push('');
    lines.push('- **Corações ativos:**');
    telemetry.hearts.forEach((heart) => {
        lines.push(`  - ${formatHeartLine(heart)}`);
    });
    lines.push('');
    lines.push(`- **Auto-ritual**: última atualização ${formatTime(telemetry.now, timezone)} (motivo: ${reason}).`);
    lines.push('- **Manager-log:**');
    const recentEvents = telemetry.managerEvents.slice(0, 3);
    if (recentEvents.length === 0) {
        lines.push('  - Sem novos eventos registrados.');
    } else {
        recentEvents.forEach((event) => {
            lines.push(`  - ${formatManagerEvent(event)}`);
        });
    }
    lines.push('- **Pendências/alertas:**');
    const pendencias = collectPendencias(telemetry.hearts, telemetry.autoMode);
    if (pendencias.length === 0) {
        lines.push('  - Sem pendências após o último batimento.');
    } else {
        pendencias.forEach((item, index) => {
            lines.push(`  ${index + 1}. ${item}`);
        });
    }
    lines.push('');

    await fs.writeFile(journalPath, `${lines.join('\n')}\n`, 'utf-8');
}

function collectPendencias(hearts, autoMode) {
    const pendencias = hearts
        .filter((heart) => heart.persona && heart.severity !== 'ok')
        .map((heart) => `${heart.id}: ${heart.statusLabel}`);

    if (!autoMode || autoMode.status !== 'active') {
        pendencias.push('Watcher auto-drive inativo — execute `npm run ai:auto:service`.');
    }

    return pendencias;
}

function describeHeartStatus(lastPulse, now) {
    if (!lastPulse) {
        return { label: '⚪ sem registro recente', severity: 'alert' };
    }

    const diffHours = (now - lastPulse) / (1000 * 60 * 60);
    const pulseLabel = formatTime(lastPulse, timezone);

    if (diffHours <= 6) {
        return { label: `🟢 pulso ${pulseLabel}`, severity: 'ok' };
    }
    if (diffHours <= 18) {
        return { label: `🟡 aguardando (último ${pulseLabel})`, severity: 'warn' };
    }
    return { label: `🔴 sem pulso desde ${formatDateTime(lastPulse, timezone)}`, severity: 'alert' };
}

function formatHeartLine(heart) {
    if (!heart.persona) {
        return `${heart.id} → buffer — ${heart.statusLabel}`;
    }
    return `${heart.id} → ${heart.persona} @ ${heart.windowLabel} — ${heart.statusLabel}${heart.note && heart.note !== '—' ? ` (${heart.note})` : ''}`;
}

function formatManagerEvent(event) {
    return `${formatDateTime(event.timestamp, timezone)} · ${event.persona} @ ${event.window} (${event.mode})`;
}

async function safeReadFile(filePath) {
    try {
        return await fs.readFile(filePath, 'utf-8');
    } catch {
        return '';
    }
}

async function readJson(filePath) {
    try {
        const raw = await fs.readFile(filePath, 'utf-8');
        return JSON.parse(raw);
    } catch {
        return null;
    }
}

async function readWindows() {
    try {
        const entries = await fs.readdir(windowsDir);
        const payload = {};
        await Promise.all(
            entries.map(async (entry) => {
                if (!entry.endsWith('.json')) return;
                const fullPath = path.join(windowsDir, entry);
                try {
                    const data = JSON.parse(await fs.readFile(fullPath, 'utf-8'));
                    payload[entry.replace('.json', '')] = data;
                } catch {
                    // ignore malformed file
                }
            }),
        );
        return payload;
    } catch {
        return {};
    }
}

function parseManagerLog(content) {
    if (!content) return [];
    const regex = /##\s([^\n]+)\n- Window:\s(.+)\n- Persona:\s(.+)\n- Mode:\s(.+)\n/g;
    const events = [];
    let match;
    while ((match = regex.exec(content))) {
        const [, timestamp, window, persona, mode] = match;
        events.push({
            timestamp: new Date(timestamp),
            window,
            persona,
            mode,
        });
    }
    return events.sort((a, b) => b.timestamp - a.timestamp);
}

function formatDate(date, tz) {
    return new Intl.DateTimeFormat('en-CA', {
        timeZone: tz,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
    })
        .format(date)
        .replace(/\//g, '-');
}

function formatHumanDate(date, tz) {
    return new Intl.DateTimeFormat('pt-BR', {
        timeZone: tz,
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
    }).format(date);
}

function formatTime(date, tz) {
    return new Intl.DateTimeFormat('pt-BR', {
        timeZone: tz,
        hour: '2-digit',
        minute: '2-digit',
    }).format(date);
}

function formatDateTime(date, tz) {
    return new Intl.DateTimeFormat('pt-BR', {
        timeZone: tz,
        day: '2-digit',
        month: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
    }).format(date);
}

function parseArgs(argv) {
    return argv.reduce((acc, item) => {
        if (!item.startsWith('--')) return acc;
        const [key, value] = item.slice(2).split('=');
        acc[key] = value ?? true;
        return acc;
    }, {});
}

await main();
