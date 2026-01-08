#!/usr/bin/env node

/**
 * Gerencia automaticamente o vínculo de personas por janela e mantém
 * o painel “Conselho de Personas” cacheado para uso em templates.
 *
 * Capacidades:
 * - Detecta e libera locks “stale” (persona marcada como locked sem janela ativa).
 * - Retoma a persona da última sessão da janela quando possível.
 * - Seleciona automaticamente uma persona livre quando não há retomada.
 * - Evita colisões: se uma persona estiver em uso por outra janela, escolhe outra.
 * - Atualiza `.ai-doc/data/identity/last-persona-panel.md` com o resultado do `ai:list-ids`
 *   (ou mantém o cache anterior se o comando não puder ser executado).
 * - Registra todas as ações em `.ai-doc/data/identity/manager-log.md` para auditoria.
 */

import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';

const ROOT_DIR = process.cwd();
const IDENTITIES_FILE = path.join(ROOT_DIR, '.ai-doc/data/identity/identities.json');
const WINDOWS_DIR = path.join(ROOT_DIR, '.ai-doc/data/live-state/windows');
const PANEL_FILE = path.join(ROOT_DIR, '.ai-doc/data/identity/last-persona-panel.md');
const MANAGER_LOG_FILE = path.join(ROOT_DIR, '.ai-doc/data/identity/manager-log.md');

main();

function main() {
    const args = parseArgs(process.argv.slice(2));
    const windowId = args.window || args.windowId || process.env.AI_WINDOW_ID;
    const developer = args.dev || args.developer || process.env.AI_DEVELOPER || 'unknown-dev';
    const preferPersona = args.persona || args.identity;
    const resumePreference = args.resume !== 'false';
    const skipPanel = args.skipPanel === 'true' || args.skipPanel === true;

    if (!windowId) {
        console.error('❌ Informe o identificador da janela com `--window <id>` ou defina AI_WINDOW_ID.');
        process.exit(1);
    }

    ensureDir(path.dirname(IDENTITIES_FILE));
    ensureDir(WINDOWS_DIR);
    ensureDir(path.dirname(PANEL_FILE));
    ensureDir(path.dirname(MANAGER_LOG_FILE));

    const db = readJson(IDENTITIES_FILE);
    const active = Array.isArray(db?.active) ? db.active : [];
    if (active.length === 0) {
        console.error('❌ Nenhuma persona ativa registrada em identities.json.');
        process.exit(1);
    }

    const windows = readAllWindowStates();
    const now = new Date().toISOString();
    const windowStatePath = getWindowStatePath(windowId);
    const windowState = readJson(windowStatePath) ?? {
        window_id: windowId,
        history: [],
        updated_at: now
    };

    const log = [];
    const cleaned = cleanupStaleLocks(active, windows, log);

    const assignment = selectPersona({
        active,
        windowState,
        windowId,
        preferPersona,
        resumePreference,
        log
    });

    if (!assignment) {
        console.error('❌ Não há personas disponíveis para esta janela.');
        process.exit(1);
    }

    const { entry: personaEntry, mode } = assignment;
    const sessionId = assignment.sessionId;
    personaEntry.state = {
        status: 'locked',
        window_id: windowId,
        session_id: sessionId,
        assigned_at: now,
        last_seen: now,
        last_session: personaEntry.state?.last_session ?? null,
        dev: developer
    };
    writeJson(IDENTITIES_FILE, db);

    const updatedWindowState = buildWindowState(windowState, {
        persona: personaEntry.persona,
        session_id: sessionId,
        assigned_at: now,
        last_seen: now,
        status: 'active',
        mode,
        dev: developer
    });
    writeJson(windowStatePath, updatedWindowState);

    appendManagerLog({
        timestamp: now,
        windowId,
        persona: personaEntry.persona,
        mode,
        notes: cleaned.length ? `Locks liberados: ${cleaned.join(', ')}` : undefined
    });

    console.log(
        `✅ Persona ${personaEntry.persona} vinculada à janela ${windowId} (modo ${mode}). Sessão: ${sessionId}`
    );

    if (!skipPanel) {
        refreshPersonaPanel({
            windowId,
            persona: personaEntry.persona,
            log
        });
    }
}

function selectPersona({ active, windowState, windowId, preferPersona, resumePreference, log }) {
    const now = new Date().toISOString();
    const reuse = resumePreference !== false;
    let mode = 'auto';
    let entry = null;

    if (windowState.active_session?.persona) {
        const candidate = findPersona(active, windowState.active_session.persona);
        if (candidate && candidate.state?.window_id === windowId) {
            mode = 'keep';
            return {
                entry: candidate,
                mode,
                sessionId: windowState.active_session.session_id || createSessionId(windowId, candidate.persona)
            };
        }
    }

    if (preferPersona) {
        const forced = findPersona(active, preferPersona);
        if (forced) {
            const state = forced.state || {};
            if (state.status === 'locked' && state.window_id && state.window_id !== windowId) {
                log.push(
                    `⚠️ Persona ${preferPersona} está em uso pela janela ${state.window_id}. Selecionando outra automaticamente.`
                );
            } else {
                entry = forced;
                mode = 'forced';
            }
        } else {
            log.push(`⚠️ Persona preferida ${preferPersona} não encontrada. Selecionando outra automaticamente.`);
        }
    }

    if (!entry && reuse && windowState.last_session?.persona) {
        const candidate = findPersona(active, windowState.last_session.persona);
        if (candidate && (candidate.state?.status ?? 'idle') !== 'locked') {
            entry = candidate;
            mode = 'resume';
        }
    }

    if (!entry) {
        entry = active.find((item) => (item.state?.status ?? 'idle') !== 'locked');
        mode = 'auto';
    }

    if (!entry) {
        return null;
    }

    const sessionId = createSessionId(windowId, entry.persona);
    entry.state = entry.state || {};
    entry.state.last_session = entry.state.last_session ?? null;
    entry.state.last_seen = now;

    return { entry, mode, sessionId };
}

function cleanupStaleLocks(active, windows, log) {
    const released = [];
    const now = Date.now();
    const STALE_HOURS = 8; // Limite de horas para considerar lock stale

    active.forEach((entry) => {
        const state = entry.state || {};
        if (state.status !== 'locked') return;

        // Caso 1: Lock sem window_id
        if (!state.window_id) {
            entry.state = makeIdleState(state);
            released.push(entry.persona);
            log.push(`🔄 Persona ${entry.persona} estava locked sem window_id. Marcada como idle.`);
            return;
        }

        // Caso 2: Arquivo de janela não existe (lock órfão)
        const windowStatePath = path.join(WINDOWS_DIR, `${state.window_id.replace(/[^a-z0-9-_]/gi, '_')}.json`);
        if (!fs.existsSync(windowStatePath)) {
            entry.state = makeIdleState(state);
            released.push(entry.persona);
            log.push(`🔄 Persona ${entry.persona} estava locked, mas arquivo da janela ${state.window_id} não existe. Marcada como idle.`);
            return;
        }

        // Caso 3: Janela existe mas não confirma o lock
        const windowState = windows[state.window_id];
        if (!windowState || windowState.active_session?.persona !== entry.persona) {
            entry.state = makeIdleState(state);
            released.push(entry.persona);
            log.push(`🔄 Persona ${entry.persona} estava locked, mas a janela ${state.window_id} não confirma o lock.`);
            return;
        }

        // Caso 4: Lock muito antigo (> STALE_HOURS)
        const lastSeen = state.last_seen ? Date.parse(state.last_seen) : null;
        if (lastSeen) {
            const hoursLocked = (now - lastSeen) / (1000 * 60 * 60);
            if (hoursLocked > STALE_HOURS) {
                entry.state = makeIdleState(state);
                released.push(entry.persona);
                log.push(`🔄 Persona ${entry.persona} estava locked há ${hoursLocked.toFixed(1)}h (limite ${STALE_HOURS}h). Marcada como idle.`);
            }
        }
    });

    if (released.length) {
        writeJson(IDENTITIES_FILE, { active, archived: [] });
    }
    return released;
}

function refreshPersonaPanel({ windowId, persona, log }) {
    const now = new Date().toISOString();
    const result = spawnSync('npm', ['run', 'ai:list-ids'], {
        encoding: 'utf-8',
        cwd: ROOT_DIR,
        env: process.env
    });

    if (result.status === 0 && result.stdout) {
        const content = [
            '---',
            `generated_at: ${now}`,
            `window_id: ${windowId}`,
            `persona: ${persona}`,
            '---',
            '',
            result.stdout.trim()
        ].join('\n');
        fs.writeFileSync(PANEL_FILE, `${content}\n`);
        console.log('🧠 Painel de personas atualizado com sucesso.');
        return;
    }

    if (fs.existsSync(PANEL_FILE)) {
        console.warn('⚠️ Não foi possível executar ai:list-ids. Usando painel cacheado anterior.');
        log.push('Painel mantido a partir do cache (ai:list-ids indisponível).');
        return;
    }

    const fallback = [
        '---',
        `generated_at: ${now}`,
        `window_id: ${windowId}`,
        `persona: ${persona}`,
        'warning: painel indisponível (ai:list-ids falhou)',
        '---',
        '',
        '_Painel indisponível. Rode `npm run ai:list-ids` manualmente para atualizar._'
    ].join('\n');
    fs.writeFileSync(PANEL_FILE, `${fallback}\n`);
    console.warn('⚠️ Painel de personas indisponível. Um placeholder foi registrado.');
}

function appendManagerLog(entry) {
    const lines = [
        '',
        `## ${entry.timestamp}`,
        `- Window: ${entry.windowId}`,
        `- Persona: ${entry.persona}`,
        `- Mode: ${entry.mode}`,
        entry.notes ? `- Notes: ${entry.notes}` : null
    ].filter(Boolean);
    fs.appendFileSync(MANAGER_LOG_FILE, `${lines.join('\n')}\n`);
}

function buildWindowState(previous, activeSession) {
    const now = new Date().toISOString();
    const history = previous.history ?? [];
    const payload = {
        window_id: previous.window_id,
        active_session: { ...activeSession, updated_at: now },
        last_session:
            previous.active_session && previous.active_session.session_id !== activeSession.session_id
                ? { ...previous.active_session, ended_at: now }
                : previous.last_session || null,
        history:
            previous.active_session && previous.active_session.session_id !== activeSession.session_id
                ? trimHistory([...history, { ...previous.active_session, ended_at: now }])
                : trimHistory(history),
        updated_at: now
    };
    return payload;
}

function makeIdleState(state) {
    const now = new Date().toISOString();
    return {
        status: 'idle',
        window_id: null,
        session_id: null,
        assigned_at: null,
        last_seen: now,
        last_session: state.session_id
            ? {
                window_id: state.window_id,
                session_id: state.session_id,
                released_at: now
            }
            : state.last_session ?? null
    };
}

function readAllWindowStates() {
    if (!fs.existsSync(WINDOWS_DIR)) return {};
    const states = {};
    fs.readdirSync(WINDOWS_DIR).forEach((entry) => {
        if (!entry.endsWith('.json')) return;
        const content = readJson(path.join(WINDOWS_DIR, entry));
        if (content) {
            states[content.window_id || entry.replace(/\.json$/, '')] = content;
        }
    });
    return states;
}

function readJson(filePath) {
    try {
        if (!fs.existsSync(filePath)) return null;
        return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    } catch (error) {
        console.warn(`⚠️ Falha ao ler ${filePath}: ${error.message}`);
        return null;
    }
}

function writeJson(filePath, payload) {
    ensureDir(path.dirname(filePath));
    fs.writeFileSync(filePath, `${JSON.stringify(payload, null, 2)}\n`);
}

function ensureDir(dirPath) {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
}

function trimHistory(history, max = 20) {
    if (history.length <= max) return history;
    return history.slice(history.length - max);
}

function getWindowStatePath(windowId) {
    const safe = windowId.replace(/[^a-z0-9-_]/gi, '_');
    return path.join(WINDOWS_DIR, `${safe}.json`);
}

function findPersona(active, name) {
    return active.find((entry) => entry.persona === name) || null;
}

function createSessionId(windowId, persona) {
    const base = `${persona || 'persona'}-${windowId || 'window'}-${Date.now()}`;
    return base.replace(/[^a-zA-Z0-9-_]/g, '_');
}

function parseArgs(argv) {
    const args = {};
    let currentKey = null;
    argv.forEach((arg) => {
        if (arg.startsWith('--')) {
            const [rawKey, rawValue] = arg.replace(/^--/, '').split('=');
            const key = rawKey.replace(/-([a-z])/g, (_, c) => c.toUpperCase());
            if (rawValue !== undefined) {
                args[key] = rawValue;
                currentKey = null;
            } else {
                args[key] = true;
                currentKey = key;
            }
        } else if (currentKey) {
            args[currentKey] = arg;
            currentKey = null;
        }
    });
    return args;
}
