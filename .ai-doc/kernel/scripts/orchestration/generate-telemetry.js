#!/usr/bin/env node

/**
 * Gera o painel consolidado de telemetria dos corações
 * lendo playbooks, auto-mode, presence e fila/manager-log.
 */

import fs from 'node:fs/promises';
import path from 'node:path';

const rootDir = process.cwd();
const aiDocDir = path.join(rootDir, '.ai-doc');
const playbooksDir = path.join(aiDocDir, 'data/orchestration/playbooks');
const windowsDir = path.join(aiDocDir, 'data/live-state/windows');
const presenceFile = path.join(aiDocDir, 'data/live-state/presence.json');
const autoModeFile = path.join(aiDocDir, 'data/live-state/auto-mode.json');
const managerLogFile = path.join(aiDocDir, 'data/identity/manager-log.md');
const queueInboxDir = path.join(aiDocDir, 'data/queue/inbox');
const dashboardFile = path.join(aiDocDir, 'data/orchestration/dashboard.md');
const journalDir = path.join(aiDocDir, 'data/orchestration/journal');

async function main() {
    const [hearts, windows, presence, autoMode, managerLog, queueItems] = await Promise.all([
        loadHearts(),
        loadWindows(),
        readJson(presenceFile),
        readJson(autoModeFile),
        loadManagerLog(5),
        loadQueueItems(5),
    ]);

    const summary = summarizeHearts(hearts);
    const markdown = renderDashboard({ hearts, windows, presence, autoMode, managerLog, queueItems, summary });
    await fs.writeFile(dashboardFile, markdown, 'utf-8');

    await fs.mkdir(journalDir, { recursive: true });
    const journalFile = path.join(journalDir, `telemetry-${new Date().toISOString().replace(/[:.]/g, '-')}.md`);
    await fs.writeFile(journalFile, markdown, 'utf-8');

    console.log(`🩺 Telemetria atualizada:\n- ${path.relative(rootDir, dashboardFile)}\n- ${path.relative(rootDir, journalFile)}`);
}

async function loadHearts() {
    try {
        const entries = await fs.readdir(playbooksDir);
        const hearts = [];
        for (const entry of entries) {
            if (!entry.endsWith('.md')) continue;
            const fullPath = path.join(playbooksDir, entry);
            const content = await fs.readFile(fullPath, 'utf-8');
            const meta = parseFrontmatter(content);
            if (!meta) continue;
            hearts.push({
                id: meta.heart_id || entry.replace('.md', ''),
                persona: meta.persona || 'N/A',
                window: meta.window || 'N/A',
                cadence: meta.cadence || 'N/A',
                ritual: meta.ritual || 'N/A',
                status: (meta.status || 'unknown').toLowerCase(),
            });
        }
        return hearts.sort((a, b) => a.id.localeCompare(b.id));
    } catch (error) {
        console.warn(`[telemetry] Não foi possível carregar playbooks: ${error.message}`);
        return [];
    }
}

async function loadWindows() {
    try {
        const entries = await fs.readdir(windowsDir);
        const result = [];
        for (const entry of entries) {
            if (!entry.endsWith('.json')) continue;
            const full = path.join(windowsDir, entry);
            const data = await readJson(full);
            if (!data) continue;
            result.push({
                windowId: data.window_id || entry.replace('.json', ''),
                active: data.active_session || null,
                updatedAt: data.updated_at || null,
            });
        }
        return result;
    } catch (error) {
        console.warn(`[telemetry] Não foi possível ler live-state/windows: ${error.message}`);
        return [];
    }
}

async function loadManagerLog(limit = 5) {
    try {
        const file = await fs.readFile(managerLogFile, 'utf-8');
        const lines = file
            .split('\n')
            .map((line) => line.trim())
            .filter(Boolean);
        return lines.slice(-limit);
    } catch {
        return [];
    }
}

async function loadQueueItems(limit = 5) {
    try {
        const entries = await fs.readdir(queueInboxDir);
        return entries
            .filter((name) => name.endsWith('.md'))
            .sort()
            .slice(0, limit);
    } catch {
        return [];
    }
}

function parseFrontmatter(content) {
    if (!content.startsWith('---')) return null;
    const closing = content.indexOf('---', 3);
    if (closing === -1) return null;
    const raw = content.slice(3, closing).trim();
    return raw.split('\n').reduce((acc, line) => {
        const [key, ...rest] = line.split(':');
        if (!key || rest.length === 0) return acc;
        acc[key.trim()] = rest.join(':').trim().replace(/^"|"$/g, '');
        return acc;
    }, {});
}

async function readJson(filePath) {
    try {
        const data = await fs.readFile(filePath, 'utf-8');
        return JSON.parse(data);
    } catch {
        return null;
    }
}

function summarizeHearts(hearts) {
    const total = hearts.length;
    const counts = hearts.reduce(
        (acc, heart) => {
            acc[heart.status] = (acc[heart.status] || 0) + 1;
            return acc;
        },
        {},
    );
    return {
        total,
        active: counts.active || counts.ativo || 0,
        suspended: counts.suspenso || counts.suspended || 0,
        maintenance: counts.manutenção || counts.maintenance || 0,
        preparing: counts['em preparação'] || counts.preparacao || 0,
        free: counts.livre || counts.free || 0,
    };
}

function statusBadge(status) {
    const normalized = status?.toLowerCase();
    const map = {
        active: '🟢 Ativo',
        ativo: '🟢 Ativo',
        'em preparação': '🟡 Preparação',
        preparacao: '🟡 Preparação',
        suspended: '🔴 Suspenso',
        suspenso: '🔴 Suspenso',
        manutenção: '🟠 Manutenção',
        maintenance: '🟠 Manutenção',
        livre: '⚪ Livre',
        free: '⚪ Livre',
    };
    return map[normalized] || '⚫ Indefinido';
}

function formatAutoMode(autoMode) {
    if (!autoMode) {
        return { badge: '⚫ Inativo', scope: '—', lastHeartbeat: 'Sem registros', status: 'inactive' };
    }
    const active = autoMode.status === 'active';
    return {
        badge: active ? '🟢 Ativo' : '🟡 Pendente',
        scope: autoMode.scope || 'n/a',
        lastHeartbeat: autoMode.lastHeartbeat || autoMode.activatedAt || 'Sem registros',
        status: autoMode.status || 'unknown',
    };
}

function renderDashboard({ hearts, windows, presence, autoMode, managerLog, queueItems, summary }) {
    const updatedAt = new Date().toISOString();
    const autoState = formatAutoMode(autoMode);
    const presenceLine = presence
        ? `${presence.current_identity || 'N/A'} @ ${presence.ide || 'n/a'} (${presence.status || 'n/a'})`
        : 'Sem presença ativa';

    const heartTable = hearts.length
        ? hearts
            .map(
                (heart) =>
                    `| ${heart.id} | ${heart.persona} ↔ ${heart.window} | ${statusBadge(heart.status)} | ${heart.cadence} | ${heart.ritual} |`,
            )
            .join('\n')
        : '| — | — | — | — | — |';

    const windowsList = windows.length
        ? windows
            .map((entry) => {
                const persona = entry.active?.persona || 'vazio';
                const status = entry.active?.status || 'idle';
                return `- ${entry.windowId}: ${persona} (${status})`;
            })
            .join('\n')
        : '- Nenhuma janela monitorada';

    const queueList = queueItems.length ? queueItems.map((item) => `- ${item}`).join('\n') : '- ✅ Inbox vazia';
    const managerList = managerLog.length ? managerLog.map((line) => `- ${line}`).join('\n') : '- Sem eventos recentes';

    const alerts = [];
    if (autoState.status !== 'active') {
        alerts.push('- Watcher não está ativo → execute `npm run ai:auto:service`.');
    }
    const staleHearts = hearts.filter((heart) => heart.status === 'suspenso' || heart.status === 'suspended');
    if (staleHearts.length) {
        alerts.push(`- Corações suspensos: ${staleHearts.map((h) => h.id).join(', ')} → rodar persona-manager + ritual.`);
    }

    return `---
title: Painel de Batimentos — Orquestração de Corações
version: 0.2.0
updated_at: ${updatedAt}
---

# 📊 Dashboard — Estado dos Corações

## 1) Resumo Geral
- **Corações ativos:** ${summary.active} / ${summary.total}
- **Watcher / Auto-mode:** ${autoState.badge} (scope: ${autoState.scope})
- **Último heartbeat:** ${autoState.lastHeartbeat}
- **Presence atual:** ${presenceLine}

## 2) Batimentos (Playbooks)
| Heart | Persona ↔ Janela | Status | Cadência | Ritual |
| --- | --- | --- | --- | --- |
${heartTable}

## 3) Janela ↔ Persona
${windowsList}

## 4) Alertas & Pendências
${alerts.length ? alerts.join('\n') : '- Nenhum alerta crítico.'}

## 5) Queue e Persona-manager
**Queue Inbox**
${queueList}

**Eventos recentes (persona-manager)**
${managerList}

## 6) Recomendações Automáticas
- \`npm run ai:auto:service\` (manter watcher ativo)
- \`npm run ai:auto-ritual -- --identity AI-JAY --dev "Junio Vitorino" --ide Windsurf\` (cadência diária)
- \`npm run ai:telemetry\` após cada turno para atualizar este painel
`;
}

main().catch((error) => {
    console.error(`❌ Falha ao gerar telemetria: ${error.message}`);
    process.exit(1);
});
