#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../../../../');
const IDENTITIES_FILE = path.join(ROOT_DIR, '.ai-doc/data/identity/identities.json');
const WINDOWS_DIR = path.join(ROOT_DIR, '.ai-doc/data/live-state/windows');

main();

function main() {
    const args = parseArgs(process.argv.slice(2));
    const windowId = args.window || args.windowId || process.env.AI_WINDOW_ID;
    const personaArg = args.persona || args.identity;

    if (!windowId && !personaArg) {
        console.error('❌ Informe pelo menos `--window <id>` ou `--persona AI-NOME` para liberar.');
        process.exit(1);
    }

    ensureDir(WINDOWS_DIR);

    const db = readJson(IDENTITIES_FILE);
    const active = Array.isArray(db?.active) ? db.active : [];
    if (active.length === 0) {
        console.error('❌ Base de identidades vazia.');
        process.exit(1);
    }

    let personaEntry = null;
    if (personaArg) {
        personaEntry = active.find(entry => entry.persona === personaArg);
        if (!personaEntry) {
            console.error(`❌ Persona ${personaArg} não encontrada.`);
            process.exit(1);
        }
    }

    const now = new Date().toISOString();

    if (windowId) {
        const windowStatePath = getWindowStatePath(windowId);
        const windowState = readJson(windowStatePath);
        if (!windowState) {
            console.warn(`⚠️  Nenhum estado encontrado para a janela ${windowId}.`);
        } else {
            if (!personaEntry && windowState.active_session?.persona) {
                personaEntry = active.find(entry => entry.persona === windowState.active_session.persona);
            }
            finalizeWindowState(windowStatePath, windowState, now);
        }
    }

    if (!personaEntry) {
        console.error('❌ Não foi possível determinar qual persona liberar.');
        process.exit(1);
    }

    const state = personaEntry.state || {};
    if (state.status !== 'locked') {
        console.log(`ℹ️  Persona ${personaEntry.persona} já está marcada como livre.`);
        return;
    }

    const lastSession = {
        window_id: state.window_id,
        session_id: state.session_id,
        released_at: now
    };

    personaEntry.state = {
        status: 'idle',
        window_id: null,
        session_id: null,
        assigned_at: null,
        last_seen: now,
        last_session: lastSession
    };

    saveIdentities(db);

    console.log(`✅ Persona ${personaEntry.persona} liberada.`);
}

function parseArgs(argv) {
    const args = {};
    let currentKey = null;
    argv.forEach(arg => {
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

function getWindowStatePath(windowId) {
    const safeName = windowId.replace(/[^a-z0-9-_]/gi, '_');
    return path.join(WINDOWS_DIR, `${safeName}.json`);
}

function finalizeWindowState(windowStatePath, windowState, timestamp) {
    const history = windowState.history ?? [];
    if (windowState.active_session) {
        history.push({
            ...windowState.active_session,
            status: 'closed',
            closed_at: timestamp
        });
    }
    const payload = {
        window_id: windowState.window_id,
        active_session: null,
        last_session: windowState.active_session
            ? {
                persona: windowState.active_session.persona,
                session_id: windowState.active_session.session_id,
                closed_at: timestamp
            }
            : windowState.last_session ?? null,
        history,
        updated_at: timestamp
    };
    writeJson(windowStatePath, payload);
}

function readJson(filePath) {
    if (!fs.existsSync(filePath)) return null;
    try {
        return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    } catch (error) {
        console.error(`⚠️  Não foi possível ler ${filePath}: ${error.message}`);
        return null;
    }
}

function writeJson(filePath, data) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

function ensureDir(dirPath) {
    if (!fs.existsSync(dirPath)) {
        fs.mkdirSync(dirPath, { recursive: true });
    }
}

function saveIdentities(db) {
    fs.writeFileSync(IDENTITIES_FILE, JSON.stringify(db, null, 2));
}
