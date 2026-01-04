#!/usr/bin/env node

import fs from 'fs';
import os from 'os';
import path from 'path';

const LIVE_STATE_DIR = path.join(process.cwd(), '.ai-doc/data/live-state');
const PRESENCE_FILE = path.join(LIVE_STATE_DIR, 'presence.json');
const DEFAULT_MAX_AGE_HOURS = 24;

main();

function main() {
    const [command, ...rawArgs] = process.argv.slice(2);
    const options = parseArgs(rawArgs);

    ensurePresenceDir();

    switch (command) {
        case 'start':
            return handleStart(options);
        case 'stop':
            return handleStop(options);
        case 'clean':
            return handleClean(options);
        case 'help':
        case undefined:
            return printHelp();
        default:
            console.error(`Comando desconhecido: ${command}`);
            return printHelp();
    }
}

function ensurePresenceDir() {
    if (!fs.existsSync(LIVE_STATE_DIR)) {
        fs.mkdirSync(LIVE_STATE_DIR, { recursive: true });
    }
}

function parseArgs(argv) {
    const options = {};
    let currentKey = null;

    argv.forEach(arg => {
        if (arg.startsWith('--')) {
            const [rawKey, rawValue] = arg.replace(/^--/, '').split('=');
            const key = toCamelCase(rawKey);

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

function toCamelCase(value) {
    return value.replace(/-([a-z])/g, (_, char) => char.toUpperCase());
}

function handleStart(options) {
    const identity = options.identity;
    const dev = options.dev || options.developer;

    if (!identity || !dev) {
        console.error('É necessário informar `--identity` e `--dev` para iniciar presença.');
        process.exit(1);
    }

    const ide = options.ide || process.env.AI_IDE || 'IDE não informada';
    const hostname = options.hostname || os.hostname();
    const task = options.task || null;
    const status = options.status || 'focused';
    const nowIso = new Date().toISOString();

    const existing = readPresenceFile() || {};
    const sessionStartedAt = existing.session_started_at || nowIso;

    const payload = {
        current_identity: identity,
        current_dev: dev,
        session_started_at: sessionStartedAt,
        active_tasks: task ? [task] : [],
        last_command: 'start',
        ide,
        hostname,
        status,
        started_at: sessionStartedAt,
        updated_at: nowIso
    };

    fs.writeFileSync(PRESENCE_FILE, JSON.stringify(payload, null, 2));
    console.log(`✅ Presença registrada para ${identity} e ${dev} em ${ide}.`);
}

function handleStop(options) {
    const identity = options.identity;
    const dev = options.dev || options.developer;
    const nowIso = new Date().toISOString();

    if (options.all) {
        stopAllPresence(nowIso);
        return;
    }

    const existing = readPresenceFile();
    if (!existing) {
        console.log('Nenhum registro de presença encontrado para encerrar.');
        return;
    }

    if (identity && existing.current_identity && existing.current_identity !== identity) {
        console.log('Nenhum registro de presença foi atualizado. Informe `--identity`, `--dev` ou ambos.');
        return;
    }

    if (dev && existing.current_dev && existing.current_dev !== dev) {
        console.log('Nenhum registro de presença foi atualizado. Informe `--identity`, `--dev` ou ambos.');
        return;
    }

    const payload = {
        ...existing,
        status: 'offline',
        ended_at: nowIso,
        updated_at: nowIso,
        last_command: 'stop'
    };

    fs.writeFileSync(PRESENCE_FILE, JSON.stringify(payload, null, 2));
    console.log('🛑 Presença finalizada.');
}

function handleClean(options) {
    const maxAgeHours = Number(options.maxAgeHours || options.maxAge) || DEFAULT_MAX_AGE_HOURS;
    const maxAgeMs = maxAgeHours * 60 * 60 * 1000;
    const now = Date.now();

    const existing = readPresenceFile();
    if (!existing) {
        console.log('🧹 Limpeza concluída. Arquivos removidos: 0');
        return;
    }

    const updatedAt = existing.updated_at ? new Date(existing.updated_at).getTime() : fs.statSync(PRESENCE_FILE).mtimeMs;
    if (now - updatedAt > maxAgeMs) {
        fs.unlinkSync(PRESENCE_FILE);
        console.log('🧹 Limpeza concluída. Arquivos removidos: 1');
        return;
    }

    console.log('🧹 Limpeza concluída. Arquivos removidos: 0');
}

function stopAllPresence(timestampIso) {
    if (!fs.existsSync(PRESENCE_FILE)) {
        console.log('Nenhum registro de presença encontrado para encerrar.');
        return;
    }

    const existing = readPresenceFile() || {};
    const payload = {
        ...existing,
        status: 'offline',
        ended_at: timestampIso,
        updated_at: timestampIso,
        last_command: 'stop-all'
    };

    fs.writeFileSync(PRESENCE_FILE, JSON.stringify(payload, null, 2));
    console.log('🛑 Presenças finalizadas em massa: 1');
}

function readPresenceFile() {
    if (!fs.existsSync(PRESENCE_FILE)) {
        return null;
    }

    try {
        return JSON.parse(fs.readFileSync(PRESENCE_FILE, 'utf-8'));
    } catch (error) {
        console.warn(`⚠️ Não foi possível ler ${PRESENCE_FILE}: ${error.message}`);
        return null;
    }
}

function printHelp() {
    console.log(`
Uso: npm run ai:presence -- <comando> [opções]

Comandos:
  start   Inicia/atualiza presença
          --identity AI-NOME        (obrigatório)
          --dev "Nome Sobrenome"    (obrigatório)
          --task caminho/da/task.md
          --ide "Cursor" | "Windsurf"
          --status focused|review|handoff
          --hostname override-do-host

  stop    Finaliza presença ativa (define status offline)
          --identity AI-NOME
          --dev "Nome Sobrenome"

  clean   Remove arquivos desatualizados
          --max-age-hours 24
`);
}
