#!/usr/bin/env node

/**
 * Converte snapshots de logs Laravel em eventos para o pipeline de insights.
 *
 * Fontes esperadas:
 * - .ai-doc/data/laravel/logs/errors.json
 * - .ai-doc/data/laravel/logs/warnings.json
 * - Arquivos em formato JSON Lines também são suportados.
 */

import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..', '..', '..');
const LOGS_DIR = path.join(ROOT, 'data', 'laravel', 'logs');
const INSIGHTS_DIR = path.join(ROOT, 'data', 'analysis', 'insights');
const EVENTS_DIR = path.join(INSIGHTS_DIR, 'events');

const sources = [
    { file: 'errors.json', defaultLevel: 'error' },
    { file: 'warnings.json', defaultLevel: 'warning' }
];

const levelToSeverity = {
    emergency: 'critical',
    alert: 'critical',
    critical: 'critical',
    error: 'high',
    warning: 'medium',
    notice: 'low',
    info: 'info',
    debug: 'info'
};

async function ensureDirs() {
    await fs.mkdir(LOGS_DIR, { recursive: true });
    await fs.mkdir(EVENTS_DIR, { recursive: true });
}

async function loadJsonOrJsonl(filePath) {
    try {
        const raw = await fs.readFile(filePath, 'utf-8');
        const trimmed = raw.trim();

        if (!trimmed) {
            return [];
        }

        if (trimmed.startsWith('[')) {
            return JSON.parse(trimmed);
        }

        // JSON Lines
        return trimmed
            .split('\n')
            .map((line) => line.trim())
            .filter(Boolean)
            .map((line) => JSON.parse(line));
    } catch (error) {
        if (error.code === 'ENOENT') {
            return [];
        }
        throw new Error(`Falha ao ler ${filePath}: ${error.message}`);
    }
}

function toEvent(entry, defaultLevel) {
    const level = (entry.level || defaultLevel || 'info').toLowerCase();
    const severity = levelToSeverity[level] ?? 'info';

    const timestamp = entry.timestamp
        ? new Date(entry.timestamp).toISOString()
        : new Date().toISOString();

    const metadata = {
        channel: entry.channel ?? 'stack',
        ...entry.context,
        ...entry.extra
    };

    if (entry.request_id) {
        metadata.request_id = entry.request_id;
    }

    return {
        source: 'logs',
        type: `${metadata.channel}-${level}`,
        severity,
        message: entry.message ?? 'Log sem mensagem',
        timestamp,
        metadata
    };
}

function resolveOutputFile(events) {
    const newest = events.reduce((acc, event) => {
        return new Date(event.timestamp) > new Date(acc) ? event.timestamp : acc;
    }, new Date().toISOString());

    const dateLabel = newest.slice(0, 10).replace(/-/g, '');
    return path.join(EVENTS_DIR, `${dateLabel}-logs.json`);
}

async function writeEvents(filePath, events) {
    let existing = [];

    try {
        const content = await fs.readFile(filePath, 'utf-8');
        const parsed = JSON.parse(content);
        existing = Array.isArray(parsed) ? parsed : [parsed];
    } catch (error) {
        if (error.code !== 'ENOENT') {
            throw new Error(`Falha ao ler ${filePath}: ${error.message}`);
        }
    }

    const merged = [...existing, ...events];
    await fs.writeFile(filePath, JSON.stringify(merged, null, 2));
}

async function main() {
    await ensureDirs();

    const entries = [];

    for (const source of sources) {
        const filePath = path.join(LOGS_DIR, source.file);
        const content = await loadJsonOrJsonl(filePath);

        for (const entry of content) {
            entries.push(toEvent(entry, source.defaultLevel));
        }
    }

    if (!entries.length) {
        console.log('Nenhum log encontrado para importar.');
        return;
    }

    const outFile = resolveOutputFile(entries);
    await writeEvents(outFile, entries);

    console.log(`✅ ${entries.length} evento(s) gerado(s) a partir de logs.`);
    console.log(`↳ Arquivo: ${path.relative(process.cwd(), outFile)}`);
}

main().catch((error) => {
    console.error('Erro ao importar logs:', error);
    process.exit(1);
});
