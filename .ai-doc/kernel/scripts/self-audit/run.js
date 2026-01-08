#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const schedulerUtils = require('../_core/utils/scheduler.cjs');
const { resolveQueuePaths, readSystemConfig } = schedulerUtils;

const PROJECT_ROOT = process.cwd();
const PRESENCE_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/live-state/presence.json');
const IDENTITIES_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/identity/identities.json');
const WINDOWS_DIR = path.join(PROJECT_ROOT, '.ai-doc/data/live-state/windows');
const queuePaths = resolveQueuePaths(PROJECT_ROOT);
const QUEUE_INBOX_DIR = queuePaths.queueInboxDir;
const QUEUE_ALERTS_DIR = path.join(queuePaths.queueDir, 'alerts');
const PERSONA_STATE_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/identity/persona-live-state.md');
const MEMORY_LOG_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/memory/memory-log.md');

main();

function main() {
    const args = parseArgs(process.argv.slice(2));
    const config = loadConfig();
    const auditCfg = config.self_audit;
    if (!auditCfg) {
        throw new Error('Configuração self_audit não encontrada em system-config.json');
    }

    const targetDate = args.date ? new Date(args.date) : new Date();
    if (Number.isNaN(targetDate.getTime())) {
        throw new Error(`Data inválida: ${args.date}`);
    }

    const dateParts = formatDate(targetDate);
    const targetDir = path.join(PROJECT_ROOT, auditCfg.folder, dateParts.year, dateParts.month);
    const targetFile = path.join(targetDir, `${dateParts.full}-self-audit.md`);

    if (fs.existsSync(targetFile) && !args.force) {
        console.log(`ℹ️  O self-audit ${path.relative(PROJECT_ROOT, targetFile)} já existe. Use --force para sobrescrever.`);
        return;
    }

    ensureDir(targetDir);

    const presence = readJson(PRESENCE_FILE, null);
    const identities = readJson(IDENTITIES_FILE, { active: [], archived: [] });
    const persona = args.identity || presence?.current_identity || identities.active[0]?.persona || 'AI-ORIONZEN';
    const developer = args.dev || args.developer || presence?.current_dev || 'Junio Vitorino';
    const personaState = identities.active.find((entry) => entry.persona === persona)?.state || {};

    const windowId = args.windowId || args.window || personaState.window_id || '-';
    const sessionId = personaState.session_id || '-';
    const lastPresence = presence?.updated_at || presence?.session_started_at || 'desconhecido';
    const lastRitual = readLastRitualEntry();

    const activeSessions = countActiveSessions(identities);
    const staleSessions = countStaleSessions(identities, auditCfg.stale_hours || 4);
    const queueCount = countFiles(QUEUE_INBOX_DIR);
    const alertCount = countFiles(QUEUE_ALERTS_DIR);

    const personasLockedOver8h = getPersonasLockedOver8h(identities);

    const indicators = {
        presenceStatus: presence && presence.status !== 'offline' ? 'ativa' : 'offline/desconhecida',
        activeSessions,
        staleSessions,
        queueCount,
        alertCount,
        personasLockedOver8h,
    };

    const actionItems = buildActionItems(indicators, auditCfg.actions || {}, windowId);

    const template = fs.readFileSync(path.join(PROJECT_ROOT, auditCfg.template), 'utf-8');
    const rendered = renderTemplate(template, {
        DATE: dateParts.full,
        PERSONA: persona,
        DEVELOPER: developer,
        STATUS: indicators.presenceStatus,
        WINDOW: windowId,
        SESSION_ID: sessionId,
        LAST_PRESENCE: lastPresence,
        LAST_RITUAL: lastRitual,
        PRESENCE_STATUS: indicators.presenceStatus,
        ACTIVE_SESSIONS: String(activeSessions),
        STALE_THRESHOLD: String(auditCfg.stale_hours || 4),
        STALE_SESSIONS: String(staleSessions),
        QUEUE_COUNT: String(queueCount),
        ALERT_COUNT: String(alertCount),
        ACTION_ITEMS: actionItems,
        LESSONS: '- Registrar aprendizado aqui.',
        NEXT_STEPS: '- Revisitar resultado no próximo ritual semanal.',
    });

    fs.writeFileSync(targetFile, rendered, 'utf-8');
    console.log(`🧠 Self-audit salvo em ${path.relative(PROJECT_ROOT, targetFile)}`);

    // opcional: atualizar persona-live-state para manter snapshot fresco
    writePersonaLiveState(identities);
}

function parseArgs(argv) {
    const opts = { force: false };
    for (let i = 0; i < argv.length; i += 1) {
        const arg = argv[i];
        if (!arg.startsWith('--')) continue;
        const [key, value] = arg.slice(2).split('=');
        if (value !== undefined) {
            opts[toCamel(key)] = value;
            continue;
        }
        const next = argv[i + 1];
        if (next && !next.startsWith('--')) {
            opts[toCamel(key)] = next;
            i += 1;
        } else {
            opts[toCamel(key)] = true;
        }
    }
    if (opts.force === 'false') opts.force = false;
    if (opts.force === 'true') opts.force = true;
    return opts;
}

function toCamel(value) {
    return value.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
}

function loadConfig() {
    const config = readSystemConfig(PROJECT_ROOT);
    if (!Object.keys(config).length) {
        throw new Error('Arquivo system-config.json não encontrado.');
    }
    return config;
}

function readJson(filePath, fallback) {
    if (!fs.existsSync(filePath)) return fallback;
    try {
        return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    } catch (error) {
        console.warn(`⚠️  Falha ao ler ${filePath}: ${error.message}`);
        return fallback;
    }
}

function ensureDir(dir) {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
}

function formatDate(date) {
    const year = String(date.getFullYear());
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return {
        year,
        month,
        day,
        full: `${year}-${month}-${day}`,
    };
}

function countActiveSessions(identities) {
    return identities.active.filter((entry) => entry.state?.status === 'locked').length;
}

function countStaleSessions(identities, staleHours) {
    const thresholdMs = (staleHours || 4) * 60 * 60 * 1000;
    const now = Date.now();
    return identities.active.filter((entry) => {
        const lastSeen = entry.state?.last_seen ? Date.parse(entry.state.last_seen) : null;
        if (!lastSeen) return false;
        return now - lastSeen > thresholdMs;
    }).length;
}

function getPersonasLockedOver8h(identities) {
    const THRESHOLD_HOURS = 8;
    const thresholdMs = THRESHOLD_HOURS * 60 * 60 * 1000;
    const now = Date.now();
    return identities.active
        .filter((entry) => {
            if (entry.state?.status !== 'locked') return false;
            const lastSeen = entry.state?.last_seen ? Date.parse(entry.state.last_seen) : null;
            if (!lastSeen) return false;
            return now - lastSeen > thresholdMs;
        })
        .map((entry) => entry.persona);
}

function countFiles(dirPath) {
    if (!dirPath || !fs.existsSync(dirPath)) return 0;
    return fs.readdirSync(dirPath).filter((name) => !name.startsWith('.')).length;
}

function buildActionItems(indicators, actions, windowId) {
    const list = [];
    if (indicators.presenceStatus !== 'ativa' && actions.presence_missing) {
        list.push(`- ${actions.presence_missing}`);
    }
    if (indicators.staleSessions > 0 && actions.session_conflict) {
        list.push(`- ${actions.session_conflict.replace('<id>', windowId || 'WINDOW_ID')}`);
    }
    if (indicators.queueCount > (actions.queue_threshold ?? Number.MAX_SAFE_INTEGER) && actions.queue_overflow) {
        list.push(`- ${actions.queue_overflow}`);
    }
    // Nova regra: Personas locked > 8h (2026-01-07)
    if (indicators.personasLockedOver8h && indicators.personasLockedOver8h.length > 0) {
        list.push(`- ⚠️ **Personas locked > 8h**: ${indicators.personasLockedOver8h.join(', ')}. Execute \`npm run ai:scheduler --force\` para liberar.`);
    }
    return list.length ? list.join('\n') : '- Nenhuma ação imediata detectada.';
}

function renderTemplate(template, replacements) {
    return template.replace(/{{\s*([A-Z0-9_]+)\s*}}/g, (_, key) => {
        if (Object.prototype.hasOwnProperty.call(replacements, key)) {
            return replacements[key];
        }
        return `{{${key}}}`;
    });
}

function readLastRitualEntry() {
    if (!fs.existsSync(MEMORY_LOG_FILE)) return '—';
    const content = fs.readFileSync(MEMORY_LOG_FILE, 'utf-8');
    const matches = content.trim().split('\n').reverse();
    const heading = matches.find((line) => line.startsWith('## '));
    return heading ? heading.replace('## ', '') : '—';
}

function writePersonaLiveState(identities) {
    const lines = [];
    const now = new Date().toISOString();
    lines.push('# Persona Live State');
    lines.push('');
    lines.push(`Atualizado em: ${now}`);

    (identities.active || []).forEach((entry) => {
        const state = entry.state || {};
        lines.push('');
        lines.push(`## ${entry.persona}`);
        lines.push(`- Dev: ${entry.dev || 'N/A'}`);
        lines.push(`- Status: ${state.status || 'unknown'}`);
        lines.push(`- Window: ${state.window_id || '-'}`);
        lines.push(`- Session: ${state.session_id || '-'}`);
        lines.push(`- Assigned at: ${state.assigned_at || '-'}`);
        lines.push(`- Last seen: ${state.last_seen || '-'}`);
        if (state.last_session) {
            lines.push(`- Última sessão: ${state.last_session.session_id || '-'} (ended: ${state.last_session.ended_at || '-'})`);
        }
    });

    ensureDir(path.dirname(PERSONA_STATE_FILE));
    fs.writeFileSync(PERSONA_STATE_FILE, `${lines.join('\n')}\n`);
}
