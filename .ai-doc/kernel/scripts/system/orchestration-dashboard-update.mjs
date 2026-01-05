import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const aiDocRoot = path.resolve(__dirname, '../../..');
const dashboardPath = path.join(aiDocRoot, 'data/orchestration/dashboard.md');
const autoModePath = path.join(aiDocRoot, 'data/live-state/auto-mode.json');
const managerLogPath = path.join(aiDocRoot, 'data/identity/manager-log.md');
const panelPath = path.join(aiDocRoot, 'data/identity/last-persona-panel.md');
const windowsDir = path.join(aiDocRoot, 'data/live-state/windows');

const reasonArg = process.argv.find((arg) => arg.startsWith('--reason='));
const reason = reasonArg ? reasonArg.split('=')[1] : 'unknown';

const heartsConfig = [
    { id: 'Heart-01 · Neon Pulse', persona: 'AI-JAY', window: 'JANELA-1' },
    { id: 'Heart-02 · Upside Down', persona: 'AI-STRANGE', window: 'JANELA-2' },
    { id: 'Heart-03 · Sierra Heist', persona: 'AI-SIERRA', window: 'JANELA-3' },
    { id: 'Heart-04 · Wednesday Echo', persona: 'AI-WEDNESDAY', window: 'JANELA-4' },
    { id: 'Heart-05 · Rick Portal', persona: 'AI-RICK', window: 'JANELA-6' },
    { id: 'Heart-06 · Backfill', persona: null, window: 'JANELA-5' },
];

async function main() {
    const now = new Date();
    const telemetry = await collectTelemetry(now);
    await writeDashboard(now, telemetry);
    console.log(`🫀 Dashboard atualizado automaticamente (motivo: ${reason}).`);
}

async function collectTelemetry(now) {
    const [autoMode, managerLog, personaPanel, windowsState] = await Promise.all([
        readJson(autoModePath),
        readFile(managerLogPath),
        readFile(panelPath),
        readWindows(),
    ]);

    const managerEvents = parseManagerLog(managerLog);
    const hearts = heartsConfig.map((heart) => {
        const windowState = windowsState?.[heart.window] ?? null;
        if (!heart.persona) {
            return {
                ...heart,
                status: '⚫ Indisponível',
                lastPulse: null,
                nextCadence: 'Sob demanda',
                note: 'Reservado para failover',
            };
        }

        const latestEvent = managerEvents.find((event) => event.persona === heart.persona);
        const lastPulse = latestEvent ? latestEvent.timestamp : null;
        const status = deriveStatus(lastPulse, now);
        const nextCadence = deriveNextCadence(lastPulse);
        const note = windowState?.active_session
            ? `Ativa em ${heart.window} (sessão ${windowState.active_session.session_id ?? 'sem ID'})`
            : latestEvent
                ? `Última janela ${latestEvent.window}`
                : 'Sem registro recente';

        return {
            ...heart,
            status,
            lastPulse,
            nextCadence,
            note,
        };
    });

    const pulses24h = managerEvents.filter((event) => now - event.timestamp <= 24 * 60 * 60 * 1000).length;
    const pulses7d = managerEvents.filter((event) => now - event.timestamp <= 7 * 24 * 60 * 60 * 1000).length;
    const activeCount = hearts.filter((heart) => heart.status.startsWith('🟢')).length;

    return {
        hearts,
        pulses24h,
        pulses7d,
        activeCount,
        autoMode,
        personaPanel,
        windowsState,
    };
}

async function writeDashboard(now, telemetry) {
    const timestamp = now.toISOString();
    const lines = [];

    lines.push('---');
    lines.push('title: Painel de Batimentos — Orquestração de Corações');
    lines.push('version: 0.2.0');
    lines.push('generated_from:');
    lines.push('  - .ai-doc/data/orchestration/manifesto.md');
    lines.push('  - .ai-doc/data/identity/last-persona-panel.md');
    lines.push('  - .ai-doc/data/live-state/windows');
    lines.push('  - .ai-doc/data/identity/manager-log.md');
    lines.push(`updated_at: ${timestamp}`);
    lines.push('---');
    lines.push('');
    lines.push('# 📊 Dashboard — Estado dos Corações');
    lines.push('');
    lines.push(`> _SSoT atualizado automaticamente em ${timestamp} (motivo: ${reason})._`);
    lines.push('');
    lines.push('## 1) Resumo Geral');
    lines.push(`- **Corações ativos:** ${telemetry.activeCount} / ${telemetry.hearts.length - 1}`);
    lines.push(`- **Pulsos (24h):** ${telemetry.pulses24h}`);
    lines.push(`- **Pulsos (7 dias):** ${telemetry.pulses7d}`);
    lines.push(`- **Auto-drive:** ${formatAutoMode(telemetry.autoMode)}`);
    lines.push('');
    lines.push('## 2) Batimentos Recentes');
    lines.push('| Heart | Persona ↔ Janela | Último pulso | Status | Próxima cadência | Observações |');
    lines.push('| --- | --- | --- | --- | --- | --- |');
    telemetry.hearts.forEach((heart) => {
        lines.push(
            `| ${heart.id} | ${heart.persona ?? '—'} ↔ ${heart.window} | ${formatDate(heart.lastPulse)} | ${heart.status} | ${heart.nextCadence} | ${heart.note} |`,
        );
    });
    lines.push('');
    lines.push('## 3) Alertas & Pendências');
    const alerts = buildAlerts(telemetry);
    alerts.forEach((alert, index) => {
        lines.push(`${index + 1}. ${alert}`);
    });
    if (alerts.length === 0) {
        lines.push('- Sem alertas no momento.');
    }
    lines.push('');
    lines.push('## 4) Fontes Consultadas');
    lines.push('- `auto-mode.json`');
    lines.push('- `manager-log.md`');
    lines.push('- `last-persona-panel.md`');
    lines.push('- `live-state/windows/*.json`');
    lines.push('');

    await fs.writeFile(dashboardPath, lines.join('\n'));
}

function deriveStatus(lastPulse, now) {
    if (!lastPulse) {
        return '⚪ Sem batimento';
    }
    const diff = now - lastPulse;
    if (diff <= 12 * 60 * 60 * 1000) {
        return '🟢 OK';
    }
    if (diff <= 48 * 60 * 60 * 1000) {
        return '🟡 Aguardando';
    }
    return '⚪ Repouso';
}

function deriveNextCadence(lastPulse) {
    if (!lastPulse) {
        return 'Programar próximo ciclo';
    }
    const next = new Date(lastPulse.getTime() + 12 * 60 * 60 * 1000);
    return next.toISOString();
}

function formatAutoMode(autoMode) {
    if (!autoMode) {
        return 'Indefinido';
    }
    return `${autoMode.status ?? 'desconhecido'} (razão: ${autoMode.reason ?? 'n/a'})`;
}

function formatDate(date) {
    if (!date) {
        return '—';
    }
    return date.toISOString();
}

function buildAlerts(telemetry) {
    const alerts = [];

    telemetry.hearts.forEach((heart) => {
        if (heart.persona && heart.status.startsWith('⚪')) {
            alerts.push(`Sem batimento recente para ${heart.id} (${heart.persona}).`);
        }
    });

    if (telemetry.autoMode && telemetry.autoMode.status !== 'inactive') {
        alerts.push(`Auto-drive em estado "${telemetry.autoMode.status}" (razão: ${telemetry.autoMode.reason ?? 'n/a'}).`);
    }

    return alerts;
}

async function readJson(filePath) {
    try {
        const content = await fs.readFile(filePath, 'utf-8');
        return JSON.parse(content);
    } catch {
        return null;
    }
}

async function readFile(filePath) {
    try {
        return await fs.readFile(filePath, 'utf-8');
    } catch {
        return '';
    }
}

async function readWindows() {
    try {
        const entries = await fs.readdir(windowsDir);
        const payload = {};
        await Promise.all(
            entries.map(async (entry) => {
                const fullPath = path.join(windowsDir, entry);
                try {
                    const data = JSON.parse(await fs.readFile(fullPath, 'utf-8'));
                    payload[entry.replace('.json', '')] = data;
                } catch {
                    // ignore malformed
                }
            }),
        );
        return payload;
    } catch {
        return {};
    }
}

function parseManagerLog(content) {
    const regex = /##\s([^\n]+)\n- Window:\s(.+)\n- Persona:\s(.+)\n- Mode:\s(.+)\n/g;
    const events = [];
    let match;
    while ((match = regex.exec(content))) {
        const [_, timestamp, window, persona] = match;
        events.push({
            timestamp: new Date(timestamp),
            window,
            persona,
        });
    }
    return events.sort((a, b) => b.timestamp - a.timestamp);
}

await main().catch((err) => {
    console.error(`⚠️ Falha ao atualizar dashboard: ${err.message}`);
    process.exit(1);
});
