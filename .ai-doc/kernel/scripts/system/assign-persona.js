#!/usr/bin/env node

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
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

    if (!windowId) {
        console.error('❌ Informe o identificador da janela com `--window <id>` ou defina AI_WINDOW_ID.');
        process.exit(1);
    }

    ensureDir(WINDOWS_DIR);

    const db = readJson(IDENTITIES_FILE);
    const active = Array.isArray(db?.active) ? db.active : [];
    if (active.length === 0) {
        console.error('❌ Nenhuma persona ativa registrada em identities.json.');
        process.exit(1);
    }

    const windowStatePath = getWindowStatePath(windowId);
    const windowState = readJson(windowStatePath) ?? { window_id: windowId, history: [] };
    const now = new Date().toISOString();

    const reusePreference = args.resume !== 'false';
    const preferredPersona = args.persona || args.identity;

    // If the window is already bound to a persona, just refresh timestamps.
    if (windowState.active_session?.persona) {
        const bound = findPersona(active, windowState.active_session.persona);
        if (bound && bound.state?.window_id === windowId) {
            bound.state.last_seen = now;
            windowState.active_session.last_seen = now;
            windowState.updated_at = now;
            saveIdentities(db);
            writeJson(windowStatePath, windowState);
            console.log(`🔁 Janela ${windowId} já vinculada à persona ${bound.persona}. Timestamps atualizados.`);
            return;
        }
        // se registro está divergente, arquiva na history e continua seleção
        windowState.history = windowState.history || [];
        windowState.history.push({
            ...windowState.active_session,
            status: 'stale',
            closed_at: now
        });
        windowState.active_session = null;
    }

    let personaEntry = null;
    let mode = 'auto';

    if (preferredPersona) {
        personaEntry = findPersona(active, preferredPersona);
        mode = 'forced';
        if (!personaEntry) {
            console.error(`❌ Persona ${preferredPersona} não encontrada em identities.json.`);
            process.exit(1);
        }
        const state = personaEntry.state || {};
        if (state.status === 'locked' && state.window_id && state.window_id !== windowId) {
            console.error(`❌ Persona ${preferredPersona} está em uso pela janela ${state.window_id}.`);
            process.exit(1);
        }
    } else if (reusePreference && windowState.last_session?.persona) {
        const lastPersona = windowState.last_session.persona;
        const candidate = findPersona(active, lastPersona);
        if (candidate && (candidate.state?.status ?? 'idle') !== 'locked') {
            personaEntry = candidate;
            mode = 'resume';
        }
    }

    if (!personaEntry) {
        personaEntry = active.find(entry => (entry.state?.status ?? 'idle') !== 'locked');
        if (!personaEntry) {
            console.error('❌ Todas as personas estão ocupadas. Libere alguma janela antes de prosseguir.');
            process.exit(1);
        }
    }

    const sessionId = args.sessionId || createSessionId(windowId, personaEntry.persona);
    const previousState = personaEntry.state || {};
    const assignment = {
        status: 'locked',
        window_id: windowId,
        session_id: sessionId,
        assigned_at: now,
        last_seen: now,
        last_session: previousState.last_session ?? null
    };

    personaEntry.state = assignment;
    saveIdentities(db);

    const updatedWindowState = {
        window_id: windowId,
        active_session: {
            persona: personaEntry.persona,
            session_id: sessionId,
            assigned_at: now,
            last_seen: now,
            status: 'active',
            mode
        },
        last_session: windowState.last_session ?? null,
        history: windowState.history ?? [],
        updated_at: now
    };

    writeJson(windowStatePath, updatedWindowState);

    console.log(`✅ Persona ${personaEntry.persona} reservada para a janela ${windowId} (${mode}).`);
    if (mode === 'resume') {
        console.log(`❓ Pergunte ao usuário: "Deseja continuar com ${personaEntry.persona}? (s/n)"`);
    }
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

function findPersona(active, persona) {
    return active.find(entry => entry.persona === persona);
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

function getWindowStatePath(windowId) {
    const safeName = windowId.replace(/[^a-z0-9-_]/gi, '_');
    return path.join(WINDOWS_DIR, `${safeName}.json`);
}

function saveIdentities(db) {
    fs.writeFileSync(IDENTITIES_FILE, JSON.stringify(db, null, 2));
}

function createSessionId(windowId, persona) {
    const token = crypto.randomUUID().split('-')[0];
    return `${persona}-${windowId}-${Date.now()}-${token}`;
}
