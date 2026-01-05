#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const PROJECT_ROOT = process.cwd();
const IDENTITIES_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/identity/identities.json');
const WINDOWS_DIR = path.join(PROJECT_ROOT, '.ai-doc/data/live-state/windows');
const PERSONA_STATE_FILE = path.join(PROJECT_ROOT, '.ai-doc/data/identity/persona-live-state.md');

main();

function main() {
    const [command, ...argv] = process.argv.slice(2);
    const options = parseArgs(argv);

    ensureDir(path.dirname(IDENTITIES_FILE));
    ensureDir(WINDOWS_DIR);

    switch (command) {
        case 'list':
            return handleList(options);
        case 'lock':
            return handleLock(options);
        case 'unlock':
            return handleUnlock(options);
        case 'help':
        case undefined:
            return printHelp();
        default:
            console.error(`Comando desconhecido: ${command}`);
            return printHelp();
    }
}

function parseArgs(args) {
    const options = {};
    let currentKey = null;

    args.forEach((arg) => {
        if (arg.startsWith('--')) {
            const [rawKey, rawValue] = arg.slice(2).split('=');
            const key = rawKey.replace(/-([a-z])/g, (_, char) => char.toUpperCase());

            if (rawValue !== undefined) {
                options[key] = rawValue;
                currentKey = null;
            } else {
                currentKey = key;
                options[key] = true;
            }
        } else if (currentKey) {
            options[currentKey] = arg;
            currentKey = null;
        }
    });

    return options;
}

function ensureDir(dir) {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
}

function handleList(options) {
    const identities = readIdentities();
    const entries = identities.active || [];
    const onlyActive = options.active || options.onlyActive;

    const filtered = onlyActive ? entries.filter((entry) => entry.state?.status === 'locked') : entries;

    if (!filtered.length) {
        console.log('Nenhuma persona registrada.');
        return;
    }

    filtered.forEach((entry) => {
        const state = entry.state || {};
        console.log(`• ${entry.persona}`);
        console.log(`   Dev: ${entry.dev || 'N/A'}`);
        console.log(`   Status: ${state.status || 'unknown'}`);
        console.log(`   Window: ${state.window_id || '-'}`);
        console.log(`   Session: ${state.session_id || '-'}`);
        console.log(`   Última atualização: ${state.last_seen || '-'}`);
    });
}

function handleLock(options) {
    const persona = options.persona || options.identity;
    const windowId = options.windowId || options.window || process.env.AI_WINDOW_ID;
    const dev = options.dev || options.developer;
    const mode = options.mode || 'manual';

    if (!persona) {
        console.error('Informe --persona para bloquear.');
        process.exit(1);
    }
    if (!windowId) {
        console.error('Informe --window-id (ou AI_WINDOW_ID no ambiente).');
        process.exit(1);
    }

    const identities = readIdentities();
    const entry = identities.active?.find((item) => item.persona === persona);
    if (!entry) {
        console.error(`Persona ${persona} não encontrada em identities.json.`);
        process.exit(1);
    }

    const now = new Date().toISOString();
    const currentState = entry.state || {};

    if (currentState.status === 'locked' && currentState.window_id && currentState.window_id !== windowId) {
        console.error(`Persona ${persona} já está em uso na janela ${currentState.window_id}.`);
        process.exit(1);
    }

    const sessionId = options.sessionId || options.session || generateSessionId(persona, windowId);
    const assignedAt = currentState.assigned_at || now;

    entry.state = {
        status: 'locked',
        window_id: windowId,
        session_id: sessionId,
        assigned_at: assignedAt,
        last_seen: now,
        last_session: currentState.last_session || null,
    };

    writeIdentities(identities);
    updateWindowState(windowId, {
        persona,
        session_id: sessionId,
        assigned_at: assignedAt,
        last_seen: now,
        status: 'active',
        dev: dev || entry.dev || 'N/A',
        mode,
    });
    writePersonaLiveState(identities);

    console.log(`🔐 Persona ${persona} vinculada à janela ${windowId}.`);
}

function handleUnlock(options) {
    const persona = options.persona || options.identity;
    const windowId = options.windowId || options.window || process.env.AI_WINDOW_ID;
    const identities = readIdentities();
    const entry = persona ? identities.active?.find((item) => item.persona === persona) : null;

    if (!entry && !windowId) {
        console.error('Informe --persona ou --window-id para liberar.');
        process.exit(1);
    }

    const targetPersona = entry?.persona || findPersonaByWindow(identities, windowId);
    if (!targetPersona) {
        console.log('Nenhuma persona correspondente encontrada.');
        return;
    }

    const personaEntry = identities.active.find((item) => item.persona === targetPersona);
    const now = new Date().toISOString();
    const lastState = personaEntry.state || {};

    personaEntry.state = {
        status: 'idle',
        window_id: null,
        session_id: null,
        assigned_at: lastState.assigned_at || null,
        last_seen: now,
        last_session: {
            window_id: lastState.window_id || null,
            session_id: lastState.session_id || null,
            ended_at: now,
        },
    };

    writeIdentities(identities);
    updateWindowState(lastState.window_id || windowId || 'unknown', null);
    writePersonaLiveState(identities);

    console.log(`🔓 Persona ${targetPersona} liberada.`);
}

function readIdentities() {
    if (!fs.existsSync(IDENTITIES_FILE)) {
        return { active: [], archived: [] };
    }

    try {
        return JSON.parse(fs.readFileSync(IDENTITIES_FILE, 'utf-8'));
    } catch (error) {
        console.error(`Erro ao ler identities.json: ${error.message}`);
        process.exit(1);
    }
}

function writeIdentities(payload) {
    fs.writeFileSync(IDENTITIES_FILE, `${JSON.stringify(payload, null, 2)}\n`);
}

function findPersonaByWindow(identities, windowId) {
    if (!windowId) return null;
    return identities.active.find((item) => item.state?.window_id === windowId)?.persona || null;
}

function updateWindowState(windowId, activeSession) {
    if (!windowId) return;

    const filePath = path.join(WINDOWS_DIR, `${windowId}.json`);
    ensureDir(path.dirname(filePath));

    const existing = fs.existsSync(filePath)
        ? JSON.parse(fs.readFileSync(filePath, 'utf-8'))
        : { window_id: windowId, history: [] };

    const now = new Date().toISOString();
    const history = existing.history || [];

    if (!activeSession) {
        if (existing.active_session) {
            history.push({ ...existing.active_session, ended_at: now });
        }

        const payload = {
            window_id: windowId,
            active_session: null,
            last_session: existing.active_session
                ? { ...existing.active_session, ended_at: now }
                : existing.last_session || null,
            history: trimHistory(history),
            updated_at: now,
        };

        fs.writeFileSync(filePath, `${JSON.stringify(payload, null, 2)}\n`);
        return;
    }

    const payload = {
        window_id: windowId,
        active_session: { ...activeSession, updated_at: now },
        last_session: existing.active_session && existing.active_session.session_id !== activeSession.session_id
            ? existing.active_session
            : existing.last_session || null,
        history: existing.active_session && existing.active_session.session_id !== activeSession.session_id
            ? trimHistory([...history, { ...existing.active_session, ended_at: now }])
            : trimHistory(history),
        updated_at: now,
    };

    fs.writeFileSync(filePath, `${JSON.stringify(payload, null, 2)}\n`);
}

function trimHistory(history, max = 50) {
    if (history.length <= max) return history;
    return history.slice(history.length - max);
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

function generateSessionId(persona, windowId) {
    return `${persona}-${windowId}-${Date.now()}-${crypto.randomBytes(4).toString('hex')}`;
}

function printHelp() {
    console.log(`
Uso: npm run ai:sessions -- <comando> [opções]

Comandos:
  list [--active]          Lista personas e seus estados.
  lock --persona AI-NOME --window-id winds-1 [--dev "Nome"] [--mode auto]
                           Bloqueia persona para uma janela específica.
  unlock --persona AI-NOME | --window-id winds-1
                           Libera persona/janela.
`);
}
