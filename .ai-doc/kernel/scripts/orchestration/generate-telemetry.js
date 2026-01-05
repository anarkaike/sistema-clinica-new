#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';

const PROJECT_ROOT = process.cwd();
const WINDOWS_DIR = path.join(PROJECT_ROOT, '.ai-doc/data/live-state/windows');
const PRESENCE_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/live-state/presence.json');
const AUTO_MODE_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/live-state/auto-mode.json');
const MANAGER_LOG_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/identity/manager-log.md');
const QUEUE_INBOX_DIR = path.join(PROJECT_ROOT, '.ai-doc/data/queue/inbox');
const OUTPUT_DIR = path.join(PROJECT_ROOT, '.ai-doc/data/orchestration/journal');
const OUTPUT_FILE = path.join(OUTPUT_DIR, 'latest-telemetry.md');

function ensureDir(dirPath) {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
}

function readJSON(filePath) {
    try {
        if (!fs.existsSync(filePath)) return null;
        const raw = fs.readFileSync(filePath, 'utf8');
        return JSON.parse(raw);
    } catch (error) {
        console.warn(`[telemetry] Não foi possível ler ${filePath}: ${error.message}`);
        return null;
    }
}

function loadWindows() {
    if (!fs.existsSync(WINDOWS_DIR)) return [];
    return fs.readdirSync(WINDOWS_DIR)
        .filter((name) => name.endsWith('.json'))
        .map((name) => {
            const data = readJSON(path.join(WINDOWS_DIR, name));
            if (!data) return null;
            return {
                windowId: data.window_id ?? name.replace('.json', ''),
                active: data.active_session ?? null,
                lastSession: data.last_session ?? null,
                updatedAt: data.updated_at ?? null,
            };
        })
        .filter(Boolean);
}

function loadManagerLog(limit = 5) {
    if (!fs.existsSync(MANAGER_LOG_FILE)) return [];
    const lines = fs.readFileSync(MANAGER_LOG_FILE, 'utf8')
        .split('\n')
        .filter((line) => line.trim().length > 0);
    return lines.slice(-limit);
}

function loadQueueItems(limit = 5) {
    if (!fs.existsSync(QUEUE_INBOX_DIR)) return [];
    return fs.readdirSync(QUEUE_INBOX_DIR)
        .filter((name) => name.endsWith('.md'))
        .slice(0, limit);
}

function buildWindowsSection(windowsData) {
    if (!windowsData.length) return '- Nenhuma janela monitorada.';
    return windowsData
        .map((entry) => {
            const persona = entry.active?.persona ?? 'sem persona';
            const status = entry.active?.status ?? 'idle';
            const mode = entry.active?.mode ?? 'n/a';
            return `- ${entry.windowId}: ${persona} (${status}, modo ${mode})`;
        })
        .join('\n');
}

function buildQueueSection(queueItems) {
    if (!queueItems.length) return '- ✅ Inbox vazia';
    return queueItems.map((name) => `- ${name}`).join('\n');
}

function buildManagerLogSection(entries) {
    if (!entries.length) return '- Sem eventos recentes.';
    return entries.map((line) => `- ${line}`).join('\n');
}

function buildAutoModeSummary(autoMode) {
    if (!autoMode) return '- Desativado';
    const status = autoMode.status ?? 'unknown';
    const scope = autoMode.scope ?? 'n/a';
    const until = autoMode.until ?? 'n/a';
    const heartbeat = autoMode.heartbeatMs ? `${autoMode.heartbeatMs}ms` : 'n/a';
    return `- Status: **${status}** | Scope: \

d ${scope} | Até: ${until} | Heartbeat: ${heartbeat}`;
}

function buildPresenceSummary(presence) {
    if (!presence) return '- Sem presença ativa';
    return `- Persona atual: **${presence.current_identity ?? 'n/a'}** (@${presence.current_dev ?? 'n/a'}) | Status: ${presence.status ?? 'n/a'} | IDE: ${presence.ide ?? 'n/a'}`;
}

function generateReport() {
    const now = new Date().toISOString();
    const windowsData = loadWindows();
    const presence = readJSON(PRESENCE_FILE);
    const autoMode = readJSON(AUTO_MODE_FILE);
    const managerEntries = loadManagerLog();
    const queueItems = loadQueueItems();

    const content = `# Telemetria ${now}

## Corações (janela ↔ persona)
${buildWindowsSection(windowsData)}

## Presença atual
${buildPresenceSummary(presence)}

## Auto-mode
${buildAutoModeSummary(autoMode)}

## Queue inbox (top 5)
${buildQueueSection(queueItems)}

## Eventos recentes do persona-manager
${buildManagerLogSection(managerEntries)}
`;

    ensureDir(OUTPUT_DIR);
    fs.writeFileSync(OUTPUT_FILE, content, 'utf8');
    console.log(`🩺 Telemetria atualizada em ${OUTPUT_FILE}`);
}

generateReport();
