import fs from 'node:fs/promises';
import path from 'node:path';

export const ROOT_DIR = process.cwd();
export const AI_DOC_DIR = path.join(ROOT_DIR, '.ai-doc');

export const PATHS = {
    manifest: path.join(AI_DOC_DIR, 'data/orchestration/manifesto.md'),
    playbooksDir: path.join(AI_DOC_DIR, 'data/orchestration/playbooks'),
    telemetryLatest: path.join(AI_DOC_DIR, 'data/orchestration/telemetry-latest.json'),
    telemetryPrevious: path.join(AI_DOC_DIR, 'data/orchestration/telemetry-prev.json'),
    latestTelemetryMarkdown: path.join(AI_DOC_DIR, 'data/orchestration/latest-telemetry.md'),
    windowsDir: path.join(AI_DOC_DIR, 'data/live-state/windows'),
    presenceFile: path.join(AI_DOC_DIR, 'data/live-state/presence.json'),
    autoModeFile: path.join(AI_DOC_DIR, 'data/live-state/auto-mode.json'),
    managerLog: path.join(AI_DOC_DIR, 'data/identity/manager-log.md'),
    queueInboxDir: path.join(AI_DOC_DIR, 'data/queue/inbox'),
    dashboardFile: path.join(AI_DOC_DIR, 'data/orchestration/dashboard.md'),
    journalDir: path.join(AI_DOC_DIR, 'data/orchestration/journal'),
    feedFile: path.join(AI_DOC_DIR, 'data/orchestration/feed.json'),
    eventsDir: path.join(AI_DOC_DIR, 'data/live-state/events'),
};

export async function safeReadFile(filePath) {
    try {
        return await fs.readFile(filePath, 'utf-8');
    } catch {
        return null;
    }
}

export async function readJson(filePath) {
    try {
        const raw = await fs.readFile(filePath, 'utf-8');
        return JSON.parse(raw);
    } catch {
        return null;
    }
}

export async function ensureDir(dirPath) {
    await fs.mkdir(dirPath, { recursive: true });
}

export async function writeFileEnsured(filePath, contents) {
    await ensureDir(path.dirname(filePath));
    await fs.writeFile(filePath, contents, 'utf-8');
}

export async function writeJsonEnsured(filePath, data) {
    await ensureDir(path.dirname(filePath));
    await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
}

export function statusBadge(status) {
    const normalized = (status || '').toLowerCase();
    const map = {
        '🟢 ativo': '🟢 Ativo',
        'ativo': '🟢 Ativo',
        'active': '🟢 Ativo',
        '🟡 em preparação': '🟡 Preparação',
        'em preparação': '🟡 Preparação',
        'preparacao': '🟡 Preparação',
        '🟠 em manutenção': '🟠 Manutenção',
        'manutenção': '🟠 Manutenção',
        'maintenance': '🟠 Manutenção',
        '🔴 suspenso': '🔴 Suspenso',
        'suspenso': '🔴 Suspenso',
        'suspended': '🔴 Suspenso',
        '⚪ livre': '⚪ Livre',
        'livre': '⚪ Livre',
        'free': '⚪ Livre',
    };
    if (map[normalized]) return map[normalized];
    if (status?.trim()) return status;
    return '⚫ Indefinido';
}

export function summarizeHearts(hearts) {
    return hearts.reduce(
        (acc, heart) => {
            const key = (heart.status || 'unknown').toLowerCase();
            acc.totals[key] = (acc.totals[key] || 0) + 1;
            acc.total += 1;
            if (['active', 'ativo', '🟢 ativo'].includes(key)) {
                acc.active += 1;
            }
            return acc;
        },
        { total: 0, active: 0, totals: {} },
    );
}

export async function loadHeartsFromManifest() {
    const manifest = await safeReadFile(PATHS.manifest);
    if (!manifest) return [];

    const lines = manifest.split('\n');
    const headerIndex = lines.findIndex((line) => line.trim().startsWith('| Heart ID'));
    if (headerIndex === -1) return [];

    const rows = [];
    for (let i = headerIndex + 2; i < lines.length; i += 1) {
        const line = lines[i];
        if (!line.trim().startsWith('|') || line.includes('---')) break;
        rows.push(line);
    }

    return rows
        .map((line) => line.split('|').slice(1, -1).map((cell) => cell.trim()))
        .filter((cells) => cells.length >= 6)
        .map(([heartId, persona, windowLabel, state, cadence, ritual]) => ({
            id: heartId.replace(/\*\*/g, '').trim(),
            persona,
            window: windowLabel,
            status: state.replace(/\*\*/g, '').trim(),
            cadence,
            ritual,
        }));
}

export async function loadWindows() {
    try {
        const entries = await fs.readdir(PATHS.windowsDir);
        const windows = [];
        for (const entry of entries) {
            if (!entry.endsWith('.json')) continue;
            const data = await readJson(path.join(PATHS.windowsDir, entry));
            if (!data) continue;
            windows.push({
                windowId: data.window_id || entry.replace('.json', ''),
                active: data.active_session || null,
                updatedAt: data.updated_at || null,
            });
        }
        return windows;
    } catch {
        return [];
    }
}

export async function loadManagerLog(limit = 5) {
    const raw = await safeReadFile(PATHS.managerLog);
    if (!raw) return [];
    return raw
        .split('\n')
        .map((line) => line.trim())
        .filter(Boolean)
        .slice(-limit);
}

export async function loadQueueItems(limit = 5) {
    try {
        const entries = await fs.readdir(PATHS.queueInboxDir);
        return entries
            .filter((name) => name.endsWith('.md'))
            .sort()
            .slice(0, limit);
    } catch {
        return [];
    }
}
