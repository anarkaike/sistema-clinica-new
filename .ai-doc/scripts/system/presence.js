#!/usr/bin/env node

import fs from 'fs';
import os from 'os';
import path from 'path';

const PRESENCE_DIR = path.join(process.cwd(), '.ai-doc/contexts/presence');
const IA_PREFIX = 'IA';
const DEV_PREFIX = 'DEV';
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
    if (!fs.existsSync(PRESENCE_DIR)) {
        fs.mkdirSync(PRESENCE_DIR, { recursive: true });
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

    upsertPresence({
        prefix: IA_PREFIX,
        name: identity,
        payload: {
            type: 'IA',
            identity,
            dev,
            ide,
            hostname,
            task,
            status,
            started_at: nowIso,
            updated_at: nowIso
        }
    });

    upsertPresence({
        prefix: DEV_PREFIX,
        name: dev,
        payload: {
            type: 'DEV',
            dev,
            identity,
            ide,
            hostname,
            task,
            status,
            started_at: nowIso,
            updated_at: nowIso
        }
    });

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

    let updated = false;

    if (identity) {
        updated = markOffline(IA_PREFIX, identity, nowIso) || updated;
    }

    if (dev) {
        updated = markOffline(DEV_PREFIX, dev, nowIso) || updated;
    }

    if (!updated) {
        console.log('Nenhum arquivo de presença foi atualizado. Informe `--identity`, `--dev` ou ambos.');
    }
}

function handleClean(options) {
    const maxAgeHours = Number(options.maxAgeHours || options.maxAge) || DEFAULT_MAX_AGE_HOURS;
    const maxAgeMs = maxAgeHours * 60 * 60 * 1000;
    const now = Date.now();
    let removed = 0;

    fs.readdirSync(PRESENCE_DIR).forEach(file => {
        if (!file.endsWith('.json')) return;
        const filePath = path.join(PRESENCE_DIR, file);
        const data = readPresence(filePath);
        const updatedAt = data?.updated_at ? new Date(data.updated_at).getTime() : fs.statSync(filePath).mtimeMs;

        if (now - updatedAt > maxAgeMs) {
            fs.unlinkSync(filePath);
            removed += 1;
        }
    });

    console.log(`🧹 Limpeza concluída. Arquivos removidos: ${removed}`);
}

function stopAllPresence(timestampIso) {
    if (!fs.existsSync(PRESENCE_DIR)) {
        console.log('Nenhum registro de presença encontrado para encerrar.');
        return;
    }

    const files = fs.readdirSync(PRESENCE_DIR).filter(file => file.endsWith('.json'));
    if (!files.length) {
        console.log('Nenhum registro de presença encontrado para encerrar.');
        return;
    }

    let updated = 0;

    files.forEach(file => {
        const filePath = path.join(PRESENCE_DIR, file);
        const existing = readPresence(filePath) || {};
        const payload = {
            ...existing,
            status: 'offline',
            ended_at: timestampIso,
            updated_at: timestampIso
        };
        fs.writeFileSync(filePath, JSON.stringify(payload, null, 2));
        updated += 1;
    });

    console.log(`🛑 Presenças finalizadas em massa: ${updated}`);
}

function upsertPresence({ prefix, name, payload }) {
    const filePath = getPresencePath(prefix, name);
    const existing = readPresence(filePath);
    const startedAt = existing?.started_at || payload.started_at;

    const nextPayload = {
        ...existing,
        ...payload,
        started_at: startedAt,
        updated_at: payload.updated_at
    };

    fs.writeFileSync(filePath, JSON.stringify(nextPayload, null, 2));
}

function markOffline(prefix, name, timestampIso) {
    const filePath = getPresencePath(prefix, name);
    const existing = readPresence(filePath);

    if (!existing) {
        console.warn(`⚠️ Arquivo de presença não encontrado para ${prefix}-${name}.`);
        return false;
    }

    const payload = {
        ...existing,
        status: 'offline',
        ended_at: timestampIso,
        updated_at: timestampIso
    };

    fs.writeFileSync(filePath, JSON.stringify(payload, null, 2));
    console.log(`🛑 Presença finalizada para ${prefix}-${name}.`);
    return true;
}

function getPresencePath(prefix, name) {
    const slug = slugify(name);
    const normalizedSlug =
        prefix === 'IA' && slug.startsWith('AI-') ? slug.slice(3) : slug;
    return path.join(PRESENCE_DIR, `${prefix}-${normalizedSlug}.json`);
}

function slugify(value) {
    return value
        .trim()
        .replace(/\s+/g, '-')
        .replace(/[^A-Za-z0-9-_]/g, '-')
        .toUpperCase();
}

function readPresence(filePath) {
    if (!fs.existsSync(filePath)) {
        return null;
    }

    try {
        return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
    } catch (error) {
        console.warn(`⚠️ Não foi possível ler ${filePath}: ${error.message}`);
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
